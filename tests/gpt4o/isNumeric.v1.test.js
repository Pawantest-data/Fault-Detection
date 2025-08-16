const fn = require("../../src/isNumeric");
describe("gpt4o isNumeric v1 (before)", () => {
  test("happy path", () => {
    expect(fn("42")).toBe(true);
  });
});
