const fn = require("../../src/debounce");
describe("codellama debounce v1 (before)", () => {
  test("happy path", () => {
    const d = fn(()=>{},10); expect(typeof d).toBe("function");
  });
});
