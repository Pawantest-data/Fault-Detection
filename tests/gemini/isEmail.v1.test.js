const fn = require("../../src/isEmail");
describe("gemini isEmail v1 (before)", () => {
  test("happy path", () => {
    expect(fn("a@b.com")).toBe(true);
  });
});
