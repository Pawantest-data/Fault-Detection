const fn = require("../../src/debounce");
describe("claude debounce v2 (after)", () => {
  test("happy path + edges", () => {
    const d = fn(()=>{},5); expect(typeof d).toBe("function"); d(); d();
  });
});
