import { get } from "@vercel/blob";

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
    const result = await get(`wishes/${id}.json`, { access: "private" });
    if (!result) throw new Error("Wish not found");
    const wish = JSON.parse(await new Response(result.stream).text());
    response.status(200).json(wish);
  } catch {
    response.status(404).json({ error: "Wish not found" });
  }
}
