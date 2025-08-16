const fn = require("../../src/isEmail");
describe("codellama isEmail v2 (after)", () => {
  test("happy path + edges", () => {
    expect(fn("a@b.com")).toBe(true); expect(fn("not-email")).toBe(false); expect(fn(123)).toBe(false);
  });
});
