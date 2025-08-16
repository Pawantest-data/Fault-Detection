function flatten(arr){
  if (!Array.isArray(arr)) return [];
  return arr.flat(Infinity);
}
module.exports = flatten;
