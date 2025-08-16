const fn = require("../../src/flatten");
describe("gpt4o flatten v1 (before)", () => {
  test("happy path", () => {
    const out = fn([1,[2,[3]]]); expect(Array.isArray(out)).toBe(true);
  });
});
