function chunk(arr, size=1){
  if (!Array.isArray(arr) || size <= 0) return [];
  const out = [];
  for (let i=0; i<arr.length; i+=size){
    out.push(arr.slice(i, i+size));
  }
  return out;
}
module.exports = chunk;
