const fn = require("../../src/isEmpty");
describe("gpt4o isEmpty v1 (before)", () => {
  test("happy path", () => {
    expect(fn([])).toBe(true);
  });
});
