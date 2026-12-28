#!/usr/bin/env node
const args = process.argv.slice(2);
let angle = 135;
let intensity = 0.82;

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--angle" && args[i + 1]) angle = Number(args[++i]);
  if (args[i] === "--intensity" && args[i + 1]) intensity = Number(args[++i]);
}

const rad = ((angle - 90) * Math.PI) / 180;
const x = (50 + Math.cos(rad) * 38).toFixed(1);
const y = (50 + Math.sin(rad) * 38).toFixed(1);

console.log(
  JSON.stringify(
    {
      "--prism-light-x": `${x}%`,
      "--prism-light-y": `${y}%`,
      "--prism-light-angle": `${angle}deg`,
      "--prism-light-intensity": String(intensity),
    },
    null,
    2,
  ),
);
