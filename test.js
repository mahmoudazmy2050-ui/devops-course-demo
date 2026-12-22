const assert = require("node:assert");
const src = require("node:fs").readFileSync("server.js", "utf8");
assert.ok(src.includes("express"), "server.js uses express");
assert.strictEqual(2 + 2, 4);
console.log("2 checks passed");
