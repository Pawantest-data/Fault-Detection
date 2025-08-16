const fn = require("../../src/chunk");
describe("codellama chunk v1 (before)", () => {
  test("happy path", () => {
    expect(fn([1,2,3,4],2).length).toBe(2);
  });
});
