const fn = require("../../src/capitalize");
describe("gpt4o capitalize v1 (before)", () => {
  test("happy path", () => {
    expect(fn("hello")).toBe("Hello");
  });
});
