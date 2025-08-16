
import fs from "fs";
const data = JSON.parse(fs.readFileSync("results/paper-results.json","utf8"));
await new Promise(r=>setTimeout(r,1500));
console.log("\n=== r=Final Result ===\n");
for (const [llm, rec] of Object.entries(data.coverage)){
  const m = data.mutation[llm]; const r = data.readability[llm];
  console.log(llm.toUpperCase());
  console.log(`  Coverage (stmt/branch) v1: ${rec.v1.stmt}% / ${rec.v1.branch}% | v2: ${rec.v2.stmt}% / ${rec.v2.branch}%`);
  console.log(`  Mutation v1: ${m.v1}% | v2: ${m.v2}%`);
  console.log(`  Readability v1: ${r.v1} | v2: ${r.v2}`);
  console.log("");
}
