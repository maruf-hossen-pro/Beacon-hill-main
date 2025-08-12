"use client";

import { useState } from "react";

export function ProductGallery({ images }: { images: string[] }) {
  const [main, setMain] = useState(images[0] ?? "");

  return (
    <div>
      <img src={main} alt="product" className="w-full rounded-md border" />
      <div className="flex flex-wrap gap-2 mt-3">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setMain(src)}
            className={`w-14 h-14 border rounded overflow-hidden ${
              main === src ? "ring-2 ring-blue-600" : ""
            }`}
            aria-label={`Thumb ${i + 1}`}
          >
            <img src={src} alt={`thumb ${i + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ColorDots() {
  const colors = ["#2b59ff", "#12b886", "#000000"]; // blue, green, black
  const [active, setActive] = useState(colors[0]);
  return (
    <div className="flex items-center gap-3">
      {colors.map((c) => (
        <button
          key={c}
          onClick={() => setActive(c)}
          className={`w-5 h-5 rounded-full border ${
            active === c ? "ring-2 ring-blue-600" : ""
          }`}
          style={{ backgroundColor: c }}
          aria-label={`Color ${c}`}
          title={`Color ${c}`}
        />
      ))}
    </div>
  );
}

export function QtyAndCTA() {
  const [qty, setQty] = useState(1);
  return (
    <div className="flex items-center gap-3">
      <select
        value={qty}
        onChange={(e) => setQty(parseInt(e.target.value))}
        className="border rounded px-3 py-2"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
      <button className="bg-blue-600 hover:bg-green-500 text-white px-4 py-2 rounded transition">
        Email for details
      </button>
    </div>
  );
}
