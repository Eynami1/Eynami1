'use client';

import { useState } from 'react';

function randomCoolColor(exclude) {
  let nextColor = exclude;

  while (nextColor === exclude) {
    const hue = 160 + Math.floor(Math.random() * 160);
    const saturation = 70 + Math.floor(Math.random() * 25);
    const lightness = 50 + Math.floor(Math.random() * 15);
    nextColor = `hsl(${hue} ${saturation}% ${lightness}%)`;
  }

  return nextColor;
}

export default function HomePage() {
  const [color, setColor] = useState('hsl(210 90% 60%)');

  return (
    <main className="container">
      <button
        type="button"
        className="hello"
        style={{ color }}
        onClick={() => setColor((currentColor) => randomCoolColor(currentColor))}
        aria-label="Change hello world text color"
      >
        Hello World
      </button>
      <p>Click the text to switch to a random cool color.</p>
      <code className="color-code">{color}</code>
    </main>
  );
}
