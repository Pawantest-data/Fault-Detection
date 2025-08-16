const fn = require("../../src/isEmpty");
describe("gemini isEmpty v2 (after)", () => {
  test("happy path + edges", () => {
    expect(fn([])).toBe(true); expect(fn("")).toBe(true); expect(fn({})).toBe(true); expect(fn([1])).toBe(false);
  });
});
