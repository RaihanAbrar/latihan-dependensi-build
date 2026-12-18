import { v4 as uuidv4 } from "uuid";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const uuidPackage = require("uuid/package.json");

console.log("Service B berjalan");
console.log("Versi UUID:", uuidPackage.version);
console.log("Generated UUID:", uuidv4());
