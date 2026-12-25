import "server-only";
import { createHash } from "node:crypto";

const issued = new Set([
  "9321d97c8b98eae626fbb09468f808d0574640c106e44e654cf0967f8d7d0937",
  "2d7a913486c08071ea6d801a30545d60b90d8ba49a81c53bd4e82c6364824c9c",
  "cac8d0ffc54243b45432b96c88e6ce561f15a6762cabc5a6ed4a3d2a110881ea",
]);
const hash = (text: string) => createHash("sha256").update(text).digest("hex");
export const grantKey = (id: string) => "premium:account:" + hash(id);

// Reserved server-only notebook keys cannot overlap UUID or g: owners.
// Insert both rows together. Either primary-key conflict rolls back the pair.
export function grantRows(id: string, input: unknown) {
  if (typeof input !== "string") return null;
  const code = input.replace(/[\s-]/g, "").toUpperCase();
  if (!/^[A-Z0-9]{16}$/.test(code)) return null;
  const digest = hash(code);
  if (!issued.has(digest)) return null;
  return [grantKey(id), "premium:used:" + digest].map(owner => ({
    owner, revision: 1, payload: { rev: 1, items: [], kind: "premium" }
  }));
}
