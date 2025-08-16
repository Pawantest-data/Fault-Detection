
import { execSync } from "node:child_process";
import fs from "fs";
const ver = process.argv[2];
if (!/^v[12]$/.test(ver)){ console.error("Usage: node scripts/run-matrix.mjs v1|v2"); process.exit(1); }
const pkg = JSON.parse(fs.readFileSync("package.json","utf8"));
const names = Object.keys(pkg.scripts)
  .filter(k => k.startsWith("test:") && k.endsWith(":"+ver))
  .sort();
for (const n of names){ console.log(":: "+n); execSync(`npm run ${n}`, {stdio:"inherit"}); }
console.log(`Completed ${names.length} scripts for ${ver}.`);
