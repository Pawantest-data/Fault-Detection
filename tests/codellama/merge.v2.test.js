const fn = require("../../src/merge");
describe("codellama merge v2 (after)", () => {
  test("happy path + edges", () => {
    const out = fn({a:1,b:{c:2}}, {b:{d:3}}); expect(out.b.d).toBe(3); expect(fn({x:1},{x:null}).x).toBe(null);
  });
});
