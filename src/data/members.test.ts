import { readdirSync } from "node:fs";
import { expect, test } from "vitest";
import members from "./members.json";

test("every local member photo exists in public/members", () => {
  // readdir instead of existsSync: Windows ignores case, GitHub Pages does not.
  const files = readdirSync("public/members").map((file) => `/members/${file}`);
  const local = members.map((member) => member.photo).filter((photo) => !photo.startsWith("http"));

  expect(files).toEqual(expect.arrayContaining(local));
});
