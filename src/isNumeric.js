function isNumeric(x){
  if (typeof x === "number") return Number.isFinite(x);
  if (typeof x === "string" && x.trim() !== "") return !Number.isNaN(Number(x));
  return false;
}
module.exports = isNumeric;
