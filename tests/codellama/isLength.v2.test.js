const fn = require("../../src/isLength");
describe("codellama isLength v2 (after)", () => {
  test("happy path + edges", () => {
    expect(fn("abc",2,3)).toBe(true); expect(fn("a",2,3)).toBe(false); expect(fn("abcd",2,3)).toBe(false);
  });
});
