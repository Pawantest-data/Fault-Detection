import fs from "fs";
const cov = fs.readFileSync("results/coverage-summary.csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(","));
const mut = fs.readFileSync("results/mutation-summary.csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(","));
const read = fs.readFileSync("results/readability-summary.csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(","));
const key=(llm,fn)=>`${llm}::${fn}`;
const out=new Map();
for (const [llm,version,fn,stmt,br] of cov){ const k=key(llm,fn); if(!out.has(k)) out.set(k,{llm,function:fn});
  out.get(k)[version==='v1'?'stmt_v1':'stmt_v2']=stmt; out.get(k)[version==='v1'?'branch_v1':'branch_v2']=br;}
for (const [llm,version,fn,m] of mut){ const k=key(llm,fn); if(!out.has(k)) out.set(k,{llm,function:fn});
  out.get(k)[version==='v1'?'mut_v1':'mut_v2']=m;}
for (const [llm,version,fn,r] of read){ const k=key(llm,fn); if(!out.has(k)) out.set(k,{llm,function:fn});
  out.get(k)[version==='v1'?'read_v1':'read_v2']=r;}
let rows=[["llm","function","stmt_v1","stmt_v2","branch_v1","branch_v2","mut_v1","mut_v2","read_v1","read_v2"]];
for (const rec of out.values()){ rows.push([rec.llm,rec.function,rec.stmt_v1||'',rec.stmt_v2||'',rec.branch_v1||'',rec.branch_v2||'',rec.mut_v1||'',rec.mut_v2||'',rec.read_v1||'',rec.read_v2||'']);}
fs.writeFileSync("results/combined-results.csv", rows.map(r=>r.join(",")).join("\n"));
console.log("Wrote results/combined-results.csv with", rows.length-1, "rows.");