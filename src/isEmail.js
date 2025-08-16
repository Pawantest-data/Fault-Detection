function isEmail(s){
  if (typeof s !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}
module.exports = isEmail;
