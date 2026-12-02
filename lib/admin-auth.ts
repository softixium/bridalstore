import { timingSafeEqual } from "node:crypto";

export function isStoreAdmin(request: Request) {
  const expected = process.env.STORE_ADMIN_KEY;
  const supplied = request.headers.get("x-store-admin-key") || "";
  if (!expected || !supplied) return false;
  const expectedBuffer = Buffer.from(expected);
  const suppliedBuffer = Buffer.from(supplied);
  return expectedBuffer.length === suppliedBuffer.length && timingSafeEqual(expectedBuffer, suppliedBuffer);
}
