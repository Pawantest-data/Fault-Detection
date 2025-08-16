const fn = require("../../src/capitalize");
describe("codellama capitalize v1 (before)", () => {
  test("happy path", () => {
    expect(fn("hello")).toBe("Hello");
  });
});
