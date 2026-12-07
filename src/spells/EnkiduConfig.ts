export type EnkiduRank = 1 | 2 | 3;
export type EnkiduRejection = 'busy' | 'grounded' | 'range' | 'sight' | 'formation';

export const ENKIDU = {
  manaCost: 26,
  cooldownSeconds: 14,
  range: 180,
  revealAt: .15,
  tipLength: 2.32,
  windup: .40,
  contactAt: .56,
  releaseSeconds: .55,
  groundClearance: .85,
  captureRadius: 10.5,
  maxLead: 21,
  holdSeconds: { 1: 2, 2: 2.6, 3: 3.2 },
} as const;
