const fn = require("../../src/capitalize");
describe("claude capitalize v1 (before)", () => {
  test("happy path", () => {
    expect(fn("hello")).toBe("Hello");
  });
});
