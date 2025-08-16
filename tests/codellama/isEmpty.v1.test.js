const fn = require("../../src/isEmpty");
describe("codellama isEmpty v1 (before)", () => {
  test("happy path", () => {
    expect(fn([])).toBe(true);
  });
});
