'use client';

import { useState } from 'react';

const COOL_COLORS = [
  '#38bdf8',
  '#22d3ee',
  '#2dd4bf',
  '#34d399',
  '#60a5fa',
  '#818cf8',
  '#a78bfa',
  '#c084fc',
  '#f472b6'
];

function pickNextColor(currentColor) {
  const choices = COOL_COLORS.filter((color) => color !== currentColor);
  return choices[Math.floor(Math.random() * choices.length)];
}

export default function HomePage() {
  const [color, setColor] = useState(COOL_COLORS[0]);

  return (
    <main className="container">
      <button
        type="button"
        className="hello"
        style={{ color }}
        onClick={() => setColor((currentColor) => pickNextColor(currentColor))}
        aria-label="Change hello world text color"
      >
        Hello World
      </button>
      <p>Click the text to switch to a random cool color.</p>
    </main>
  );
}
