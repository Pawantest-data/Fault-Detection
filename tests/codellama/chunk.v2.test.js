const fn = require("../../src/chunk");
describe("codellama chunk v2 (after)", () => {
  test("happy path + edges", () => {
    expect(fn([1,2,3,4],2).length).toBe(2); expect(fn([1,2,3,4],0)).toEqual([]); expect(fn("x",2)).toEqual([]);
  });
});
