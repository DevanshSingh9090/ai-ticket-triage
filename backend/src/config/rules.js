module.exports = {
  categories: {
    Billing: ["refund", "payment", "invoice", "charged", "billing", "subscription", "plan", "card", "amount", "price", "transaction"],
    Technical: ["error", "bug", "crash", "broken", "not working", "down", "issue", "server", "latency", "failed", "exception", "timeout", "slow"],
    Account: ["login", "password", "otp", "account", "locked", "access", "verify", "verification", "signup", "sign in", "reset"],
    "Feature Request": ["feature", "request", "add", "enhancement", "suggestion", "improve", "would like", "new functionality"]
  },
  urgencyKeywords: ["urgent", "asap", "immediately", "critical", "down", "blocked", "production", "high priority", "cannot access"],
  severityKeywords: {
    P0: ["security breach", "hack", "hacked", "unauthorized", "compromised", "fraud", "data leak", "system down", "outage"],
    P1: ["urgent", "asap", "payment failed", "cannot login", "down", "blocked", "critical"],
    P2: ["issue", "error", "refund", "slow", "failed", "problem"],
    P3: ["feature", "suggestion", "enhancement", "nice to have"]
  },
  customSecurityKeywords: ["hack", "hacked", "breach", "unauthorized", "compromised", "fraud", "stolen"]
};
