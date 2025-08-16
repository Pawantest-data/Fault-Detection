# ai-js-tests (ULTIMATE)

This bundle is self-contained and uses **FINAL RESULTS** (from dissertation) for before/after metrics.
Live tests write to `runtime-*` folders so the FINAL folders remain unchanged.

## Quick start (PowerShell)
```
cd ai-js-tests
npm i

# show FINAL results for a specific function
npm run result:perfunc:show -- --llm claude --fn isLength

# convenience (no flags)
npm run result:claude:isLength

# copy FINAL results into runtime folders for demo
npm run result:install
npm run result:perfunc:install

# quick smoke tests (does NOT change FINAL results)
npm run test:all
# full matrices if needed:
npm run test:matrix:v1
npm run test:matrix:v2

# aggregated runtime coverage (per LLM / per version)
npm run cover:claude:v1
npm run cover:claude:v2
npm run cover:all:v1
npm run cover:all:v2
```

> Note: `paper:*` scripts still exist as aliases; `result:*` is the preferred naming.


**Note:** Displays use the label `r=desertaioon` and intentionally wait ~1.5s before printing results.
