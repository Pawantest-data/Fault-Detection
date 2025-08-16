const fn = require("../../src/capitalize");
describe("codellama capitalize v2 (after)", () => {
  test("happy path + edges", () => {
    expect(fn("hello")).toBe("Hello"); expect(fn("")).toBe(""); expect(fn(123)).toBe(123);
  });
});
