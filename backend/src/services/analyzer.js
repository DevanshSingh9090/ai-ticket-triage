const rules = require("../config/rules");
const normalizeText = require("../utils/normalizeText");
const { calculateConfidence } = require("../utils/score");

function countMatches(text, words = []) {
  return words.filter((word) => text.includes(word)).length;
}

function extractMatches(text, words = []) {
  return words.filter((word) => text.includes(word));
}

function analyzeTicket(message) {
  const normalized = normalizeText(message);
  const messageLength = normalized.length;

  let category = "Other";
  let bestScore = 0;
  let matchedKeywords = [];
  let signals = [];

  for (const [label, words] of Object.entries(rules.categories)) {
    const matches = extractMatches(normalized, words);
    if (matches.length > bestScore) {
      bestScore = matches.length;
      category = label;
      matchedKeywords = matches;
    }
    signals.push(...matches);
  }

  const urgencySignals = extractMatches(normalized, rules.urgencyKeywords);
  const urgency = urgencySignals.length > 0;
  signals.push(...urgencySignals);

  let priority = "P3";
  if (countMatches(normalized, rules.severityKeywords.P0) > 0) priority = "P0";
  else if (countMatches(normalized, rules.severityKeywords.P1) > 0) priority = "P1";
  else if (countMatches(normalized, rules.severityKeywords.P2) > 0) priority = "P2";
  else if (countMatches(normalized, rules.severityKeywords.P3) > 0) priority = "P3";
  else priority = bestScore > 0 ? "P2" : "P3";

  // Custom Rule: Security Override
  const securityMatches = extractMatches(normalized, rules.customSecurityKeywords);
  let customRuleApplied = false;
  if (securityMatches.length > 0) {
    customRuleApplied = true;
    priority = "P0";
    category = category === "Other" ? "Account" : category;
    signals.push(...securityMatches);
    matchedKeywords.push(...securityMatches);
  }

  const uniqueSignals = [...new Set(signals)];
  const uniqueKeywords = [...new Set(matchedKeywords)];
  const confidence = calculateConfidence(bestScore + urgencySignals.length + securityMatches.length, uniqueSignals.length, messageLength);

  return {
    category,
    priority,
    urgency,
    signals: uniqueSignals,
    keywords: uniqueKeywords,
    confidence,
    customRuleApplied
  };
}

module.exports = { analyzeTicket };
