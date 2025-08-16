const fn = require("../../src/isEmpty");
describe("claude isEmpty v1 (before)", () => {
  test("happy path", () => {
    expect(fn([])).toBe(true);
  });
});
