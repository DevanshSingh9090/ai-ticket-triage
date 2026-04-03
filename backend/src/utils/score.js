function round(num) {
  return Math.round(num * 100) / 100;
}

function calculateConfidence(matchCount, uniqueSignals, messageLength) {
  const base = Math.min(matchCount * 0.18, 0.72);
  const signalBoost = Math.min(uniqueSignals * 0.05, 0.2);
  const lengthAdjustment = messageLength > 20 ? 0.06 : 0.02;
  return round(Math.min(base + signalBoost + lengthAdjustment, 0.98));
}

module.exports = { round, calculateConfidence };
