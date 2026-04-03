const { analyzeTicket } = require("../src/services/analyzer");

describe("Ticket Analyzer", () => {
  test("classifies billing ticket", () => {
    const result = analyzeTicket("I need a refund because my payment failed");
    expect(result.category).toBe("Billing");
  });

  test("detects urgency and high priority", () => {
    const result = analyzeTicket("This is urgent, production is down");
    expect(result.urgency).toBe(true);
    expect(["P0", "P1"]).toContain(result.priority);
  });

  test("applies security custom rule", () => {
    const result = analyzeTicket("My account was hacked and there is unauthorized access");
    expect(result.customRuleApplied).toBe(true);
    expect(result.priority).toBe("P0");
  });

  test("classifies feature request", () => {
    const result = analyzeTicket("Please add dark mode feature in the dashboard");
    expect(result.category).toBe("Feature Request");
  });
});
