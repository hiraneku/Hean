export type EnkiduRank = 1 | 2 | 3;
export type EnkiduRejection = 'busy' | 'grounded' | 'range' | 'sight' | 'formation';
export type EnkiduExitReason = 'retract' | 'miss' | 'shatter';
export type EnkiduStatus = 'opening' | 'bound' | EnkiduExitReason;

export const ENKIDU = {
  manaCost: 26,
  cooldownSeconds: 14,
  range: 180,
  revealAt: .14,
  tipLength: 2.48,
  windup: .40,
  contactAt: .58,
  // These time the metal/portal outro only. They never limit the restraint.
  releaseSeconds: { retract: .91, miss: .72, shatter: 1.01 },
  groundClearance: .85,
  captureRadius: 10.5,
  maxLead: 21,
} as const;
