/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */

const formatPx = (rem: string) =>
  `${new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 }).format(16 * parseFloat(rem))}px`;

// Fluid tokens use `clamp(<min>, <preferred>, <max>)`. Show the range from the smallest to the largest viewport.
export const formatFluidValue = (value: string) => {
  const match = /^clamp\(([^,]+),[^,]+,([^,)]+)\)$/.exec(value);

  return match ? `${formatPx(match[1].trim())} tot ${formatPx(match[2].trim())}` : value;
};
