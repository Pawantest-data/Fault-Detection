
import { execSync } from "node:child_process";
import fs from "fs";
const pkg = JSON.parse(fs.readFileSync("package.json","utf8"));
const names = Object.keys(pkg.scripts).filter(s => s.startsWith("test:")).sort().slice(0,8);
for (const n of names){ console.log(":: "+n); execSync(`npm run ${n}`, {stdio:"inherit"}); }
console.log("Smoke run completed with", names.length, "scripts.");
