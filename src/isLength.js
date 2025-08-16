function isLength(str, min=0, max=Infinity){
  if (typeof str !== "string") return false;
  const n = str.length;
  return n >= min && n <= max;
}
module.exports = isLength;
