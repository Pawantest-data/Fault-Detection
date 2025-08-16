const fn = require("../../src/isNumeric");
describe("gpt4o isNumeric v2 (after)", () => {
  test("happy path + edges", () => {
    expect(fn("42")).toBe(true); expect(fn(" ")).toBe(false); expect(fn(NaN)).toBe(false);
  });
});
