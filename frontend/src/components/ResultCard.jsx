import React from "react";

export default function ResultCard({ result }) {
  if (!result) return null;

  return (
    <div className="card">
      <h2>Latest Analysis</h2>
      <div className="grid">
        <p><strong>Category:</strong> {result.category}</p>
        <p><strong>Priority:</strong> {result.priority}</p>
        <p><strong>Urgency:</strong> {result.urgency ? "Yes" : "No"}</p>
        <p><strong>Confidence:</strong> {result.confidence}</p>
        <p><strong>Custom Rule:</strong> {result.customRuleApplied ? "Applied" : "No"}</p>
      </div>

      <div className="tagWrap">
        <strong>Signals:</strong>
        {result.signals?.length ? result.signals.map((item, idx) => <span key={idx} className="tag">{item}</span>) : <span> None</span>}
      </div>

      <div className="tagWrap">
        <strong>Keywords:</strong>
        {result.keywords?.length ? result.keywords.map((item, idx) => <span key={idx} className="tag">{item}</span>) : <span> None</span>}
      </div>
    </div>
  );
}
