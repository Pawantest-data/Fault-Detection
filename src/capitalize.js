function capitalize(str){
  if (typeof str !== "string" || str.length === 0) return str;
  const head = str.charAt(0).toUpperCase();
  const tail = str.slice(1);
  return head + tail;
}
module.exports = capitalize;
