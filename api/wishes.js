import { randomUUID } from "node:crypto";
import { put } from "@vercel/blob";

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

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const wish = normalizeWish(request.body);
    const id = randomUUID();
    await put(`wishes/${id}.json`, JSON.stringify({ ...wish, id }), {
      access: "private",
      addRandomSuffix: false,
      contentType: "application/json",
    });
    response.status(201).json({ ...wish, id });
  } catch (error) {
    console.error("Unable to save wish:", error);
    response.status(503).json({
      error: "Wish storage is unavailable. Make sure a Vercel Blob store is connected to this project.",
    });
  }
}
