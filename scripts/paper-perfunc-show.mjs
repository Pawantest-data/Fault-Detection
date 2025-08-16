
import fs from "fs";

function parseArgs(argv){
  const args = {};
  for (let i=0;i<argv.length;i++){
    let t = argv[i];
    if (t.startsWith("--")){
      t = t.replace(/^--/, "");
      if (t.includes("=")){
        const [k, ...rest] = t.split("=");
        args[k] = rest.join("=");
      } else {
        const k = t; const next = argv[i+1];
        if (next && !next.startsWith("-")){ args[k]=next; i++; } else { args[k]=true; }
      }
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const alias = { "t4o":"gpt4o","4o":"gpt4o","gpt-4o":"gpt4o" };
let llm = (args.llm || args.l || "").toString().toLowerCase();
llm = alias[llm] || llm;
const fn = (args.fn || args.f || "").toString().trim();

const validLLMs = ["gpt4o","claude","gemini","codellama"];
const validFns = ["capitalize","chunk","debounce","flatten","isEmail","isEmpty","isLength","isNumeric","merge","uniq"];
if (!validLLMs.includes(llm) || !validFns.includes(fn)){
  console.error("Usage: npm run paper:perfunc:show -- --llm <gpt4o|claude|gemini|codellama> --fn <function>");
  console.error("Functions:", validFns.join(", "));
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync("results/paper-per-function.json","utf8"));
const rec = data?.[llm]?.[fn];
await new Promise(r=>setTimeout(r,1500));
if (!rec){ console.error(`No FINAL per-function data for ${llm}/${fn}.`); process.exit(2); }

console.log(`\n=== r=desertaioon
console.log(`v1  stmt ${rec.v1.statement}% | br ${rec.v1.branch}% | mut ${rec.v1.mutation}% | read ${rec.v1.readability}`);
console.log(`v2  stmt ${rec.v2.statement}% | br ${rec.v2.branch}% | mut ${rec.v2.mutation}% | read ${rec.v2.readability}\n`);
