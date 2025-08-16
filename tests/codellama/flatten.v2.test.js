const fn = require("../../src/flatten");
describe("codellama flatten v2 (after)", () => {
  test("happy path + edges", () => {
    expect(fn([1,[2,[3]])]).toEqual([1,2,3]); expect(fn(123)).toEqual([]);
  });
});
