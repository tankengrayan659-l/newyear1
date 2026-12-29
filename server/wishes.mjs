import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

const dataDirectory = path.resolve(process.cwd(), "data");
const dataFile = path.join(dataDirectory, "wishes.json");
let writeQueue = Promise.resolve();

const json = (response, status, body) => {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.end(JSON.stringify(body));
};

const readWishes = async () => {
  try {
    return JSON.parse(await readFile(dataFile, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
};

const writeWishes = (wishes) =>
  writeQueue = writeQueue.then(async () => {
    await mkdir(dataDirectory, { recursive: true });
    const temporaryFile = `${dataFile}.${process.pid}.tmp`;
    await writeFile(temporaryFile, JSON.stringify(wishes), "utf8");
    await rename(temporaryFile, dataFile);
  });

const readRequestBody = (request) =>
  new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > 1_500_000) {
        reject(new Error("Wish payload is too large"));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    request.on("error", reject);
  });

const normalizeWish = (value) => {
  if (!value || typeof value !== "object") throw new Error("Invalid wish");
  const recipient = typeof value.recipient === "string" ? value.recipient.trim().slice(0, 40) : "";
  const message = typeof value.message === "string" ? value.message.trim().slice(0, 140) : "";
  const style = ["midnight", "aurora", "royal"].includes(value.style) ? value.style : null;
  if (!recipient || !style) throw new Error("Invalid wish");

  const wish = { recipient, message, style };
  if (typeof value.imageUrl === "string" && /^data:image\/(?:jpeg|png|webp);base64,/i.test(value.imageUrl)) {
    wish.imageUrl = value.imageUrl;
  }
  return wish;
};

export const createWishApiHandler = () => async (request, response, next) => {
  const url = new URL(request.url, "http://localhost");
  if (!url.pathname.startsWith("/api/wishes")) return next();

  try {
    if (request.method === "POST" && url.pathname === "/api/wishes") {
      const wish = normalizeWish(JSON.parse(await readRequestBody(request)));
      const id = randomUUID();
      const savedWish = { ...wish, id };
      const wishes = await readWishes();
      wishes[id] = savedWish;
      await writeWishes(wishes);
      json(response, 201, savedWish);
      return;
    }

    const id = url.pathname.slice("/api/wishes/".length);
    if (request.method === "GET" && /^[a-f0-9-]{36}$/i.test(id)) {
      const wishes = await readWishes();
      const wish = wishes[id];
      if (!wish) {
        json(response, 404, { error: "Wish not found" });
        return;
      }
      json(response, 200, wish);
      return;
    }

    json(response, 404, { error: "Not found" });
  } catch (error) {
    json(response, error instanceof SyntaxError || /payload|Invalid wish/i.test(error.message)
      ? 400
      : 500, { error: "Unable to save or load this wish" });
  }
};
