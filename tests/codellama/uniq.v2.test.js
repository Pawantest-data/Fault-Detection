const fn = require("../../src/uniq");
describe("codellama uniq v2 (after)", () => {
  test("happy path + edges", () => {
    expect(fn([1,1,2,2,3])).toEqual([1,2,3]); expect(fn("no")).toEqual([]);
  });
});
