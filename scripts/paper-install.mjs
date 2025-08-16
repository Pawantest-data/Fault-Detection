
import fs from "fs"; import path from "path";
function cp(src, dst){ fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(src, dst); }
const models = ["gpt4o","claude","gemini","codellama"];
for (const llm of models){
  for (const v of ["v1","v2"]){
    cp(`coverage/${llm}-${v}/coverage-summary.json`, `runtime-coverage/${llm}-${v}-final/coverage-summary.json`);
    cp(`mutation/${llm}-${v}/reports/mutation-report.json`, `runtime-mutation/${llm}-${v}-final/mutation-report.json`);
  }
}
console.log("Final results copied to runtime-coverage/*-final and runtime-mutation/*-final.");
