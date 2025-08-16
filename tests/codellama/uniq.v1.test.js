const fn = require("../../src/uniq");
describe("codellama uniq v1 (before)", () => {
  test("happy path", () => {
    expect(fn([1,1,2,2,3]).length).toBe(3);
  });
});
