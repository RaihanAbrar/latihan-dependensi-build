const uuid = require("uuid");

console.log("Service A berjalan");
console.log("Versi UUID:", require("uuid/package.json").version);
console.log("Generated UUID:", uuid.v4());
