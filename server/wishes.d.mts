export type WishApiHandler = (
  request: import("node:http").IncomingMessage,
  response: import("node:http").ServerResponse,
  next: () => void,
) => void | Promise<void>;

export function createWishApiHandler(): WishApiHandler;
