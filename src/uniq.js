function uniq(arr){
  if (!Array.isArray(arr)) return [];
  return Array.from(new Set(arr));
}
module.exports = uniq;
