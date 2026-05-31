"use client";

import { useState } from "react";

export default function SizeSelector({ sizes }: { sizes: string[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!picked) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="ss">
      <div className="ss-head">
        <span className="ss-label">Select size · UK</span>
        <a href="#" className="ss-guide">
          Size guide
        </a>
      </div>
      <div className="ss-grid">
        {sizes.map((s) => (
          <button
            key={s}
            type="button"
            className={`ss-size${picked === s ? " is-picked" : ""}`}
            onClick={() => setPicked(s)}
            aria-pressed={picked === s}
          >
            {s}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="ss-cta"
        disabled={!picked}
        onClick={handleAdd}
      >
        {added
          ? "Added to bag"
          : picked
            ? `Add UK ${picked} to bag`
            : "Select a size"}
      </button>
      <p className="ss-note">
        Complimentary shipping worldwide · 30-day returns · Lifetime resoling
      </p>
    </div>
  );
}
