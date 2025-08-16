const fn = require("../../src/isEmpty");
describe("gemini isEmpty v1 (before)", () => {
  test("happy path", () => {
    expect(fn([])).toBe(true);
  });
});
