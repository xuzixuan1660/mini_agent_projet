"use client";

import { useState } from "react";

const modes = ["Translate", "Explain", "Ask", "Summarize"];

export function UploadForm() {
  const [selectedMode, setSelectedMode] = useState("Explain");

  return (
    <div className="stack">
      <div className="upload-box">
        <label htmlFor="file">Lecture PDF</label>
        <input id="file" type="file" accept="application/pdf" />
        <small style={{ color: "var(--muted)" }}>
          Start with one lecture deck. Page-level parsing is enough for the MVP.
        </small>
      </div>

      <div className="stack">
        <label htmlFor="mode">Mode</label>
        <select
          id="mode"
          value={selectedMode}
          onChange={(event) => setSelectedMode(event.target.value)}
        >
          {modes.map((mode) => (
            <option key={mode} value={mode}>
              {mode}
            </option>
          ))}
        </select>
      </div>

      <div className="actions">
        <button className="button" type="button">
          Parse document
        </button>
        <button className="button secondary" type="button">
          Preview output schema
        </button>
      </div>
    </div>
  );
}
