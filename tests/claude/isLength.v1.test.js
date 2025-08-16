const fn = require("../../src/isLength");
describe("claude isLength v1 (before)", () => {
  test("happy path", () => {
    expect(fn("abc",2,3)).toBe(true);
  });
});
