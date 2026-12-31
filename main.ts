import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) data[i] = byte ^ 32;
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), data);
