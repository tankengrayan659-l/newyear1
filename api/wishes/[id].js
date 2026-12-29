import { head } from "@vercel/blob";

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.status(405).json({ error: "Method not allowed" });
    return;
  }

  const id = request.query.id;
  if (typeof id !== "string" || !/^[a-f0-9-]{36}$/i.test(id)) {
    response.status(400).json({ error: "Invalid wish" });
    return;
  }

  try {
    const blob = await head(`wishes/${id}.json`);
    const wishResponse = await fetch(blob.url);
    if (!wishResponse.ok) throw new Error("Wish not found");
    response.status(200).json(await wishResponse.json());
  } catch {
    response.status(404).json({ error: "Wish not found" });
  }
}
