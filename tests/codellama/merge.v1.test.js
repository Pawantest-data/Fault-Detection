const fn = require("../../src/merge");
describe("codellama merge v1 (before)", () => {
  test("happy path", () => {
    const out = fn({a:1,b:{c:2}}, {b:{d:3}}); expect(out.b.d).toBe(3);
  });
});
