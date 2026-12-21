import { existsSync } from "node:fs";
import { join } from "node:path";
import { armada } from "./fleet";

export function tersedia(path: string) {
  return existsSync(join(process.cwd(), "public", path));
}
export function fotoArmada() {
  return armada.map(
    (a) =>
      ["jpg", "jpeg", "webp", "png"]
        .map((ext) => "/armada/" + a.id + "." + ext)
        .find(tersedia) || null,
  );
}
