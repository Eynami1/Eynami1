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
  const [flashKey, setFlashKey] = useState(0);

  const handleClick = () => {
    setColor((currentColor) => randomCoolColor(currentColor));
    setFlashKey((currentKey) => currentKey + 1);
  };

  return (
    <main className="container">
      <button
        key={flashKey}
        type="button"
        className="hello flash"
        style={{ color }}
        onClick={handleClick}
        aria-label="Change hello world text color"
      >
        Hello World
      </button>
      <p>Click the text to switch to a random cool color.</p>
      <code className="color-code">{color}</code>
    </main>
  );
}
