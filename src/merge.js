function merge(a, b){
  if (typeof a !== "object" || typeof b !== "object" || a == null || b == null) return a;
  const out = { ...a };
  for (const [k, v] of Object.entries(b)){
    if (typeof v === "object" && v != null && typeof out[k] === "object" && out[k] != null){
      out[k] = merge(out[k], v);
    } else {
      out[k] = v;
    }
  }
  return out;
}
module.exports = merge;
