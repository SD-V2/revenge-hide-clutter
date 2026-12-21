// Updates manifest.json's hash so Revenge picks up changes to index.js.
const fs = require("fs");
const crypto = require("crypto");
const js = fs.readFileSync(__dirname + "/index.js");
const manifest = JSON.parse(fs.readFileSync(__dirname + "/manifest.json", "utf8"));
manifest.hash = crypto.createHash("sha256").update(js).digest("hex");
fs.writeFileSync(__dirname + "/manifest.json", JSON.stringify(manifest, null, 2) + "\n");
console.log("hash", manifest.hash);
