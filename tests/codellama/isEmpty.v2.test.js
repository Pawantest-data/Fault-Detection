const fn = require("../../src/isEmpty");
describe("codellama isEmpty v2 (after)", () => {
  test("happy path + edges", () => {
    expect(fn([])).toBe(true); expect(fn("")).toBe(true); expect(fn({})).toBe(true); expect(fn([1])).toBe(false);
  });
});
