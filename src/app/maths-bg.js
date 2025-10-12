// Dynamically generate a random SVG maths background and set it as the body background
const symbols = [
  { char: '∫', size: 64 },
  { char: '∑', size: 64 },
  { char: 'dx', size: 48 },
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max) {
  return Math.random() * (max - min) + min;
}

function generateSVG(width, height, count) {
  let svg = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">`;
  for (let i = 0; i < count; i++) {
    const s = symbols[randomInt(0, symbols.length - 1)];
    const x = randomInt(-30, width - 10);
    const y = randomInt(30, height - 10);
    const rotate = randomInt(-40, 40);
    const opacity = randomFloat(0.10, 0.20).toFixed(2);
  svg += `<text x="${x}" y="${y}" font-size="${s.size}" fill="#ffffff" opacity="${opacity}" font-family='\'STIX Two Math\', serif' transform="rotate(${rotate} ${x} ${y})">${s.char}</text>`;
  }
  svg += '</svg>';
  return svg;
}

function encodeSVG(svg) {
  return svg
    .replace(/\s+/g, ' ')
    .replace(/'/g, '%27')
    .replace(/"/g, '%22')
    .replace(/#/g, '%23')
    .replace(/</g, '%3C')
    .replace(/>/g, '%3E');
}

export function setRandomMathsBackground() {
  const width = 320;
  const height = 320;
  const count = 8;
  const svg = generateSVG(width, height, count);
  const svgUrl = `url('data:image/svg+xml;utf8,${encodeSVG(svg)}')`;
  document.body.style.background = `${svgUrl}, linear-gradient(to right, #2bbea5, #3212eb)`;
  document.body.style.backgroundRepeat = 'repeat';
  document.body.style.backgroundSize = `${width}px ${height}px, auto`;
}

// Run on load
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', setRandomMathsBackground);
}