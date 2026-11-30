export function getBudgetProgressPresentation(progressPercent: number): {
  displayPercent: number;
  visualPercent: number;
} {
  const displayPercent = Number.isFinite(progressPercent) ? progressPercent : 0;
  return {displayPercent, visualPercent: Math.min(100, Math.max(0, displayPercent))};
}
