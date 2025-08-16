function debounce(fn, wait=50){
  let t;
  return (...args)=>{
    clearTimeout(t);
    t = setTimeout(()=>fn(...args), wait);
  };
}
module.exports = debounce;
