import React from "react";

export default function StatusMessage({ error }) {
  if (!error) return null;
  return <div className="errorBox">{error}</div>;
}
