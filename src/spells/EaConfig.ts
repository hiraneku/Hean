/** Hean balance (not lore). The radius is shared by the moving pressure face and collision. */
export const EA = {
  manaCost: 52,
  cooldown: 19,
  summonTime: .46,
  drawTime: 1.44,
  wakeTime: 1.7,
  range: 300,
  speed: 252,
  startRadius: 6.4,
  endRadius: 32,
  damage: 420,
} as const;

export function eaRadius(distance: number): number {
  return EA.startRadius + (EA.endRadius - EA.startRadius) * Math.max(0, Math.min(1, distance / EA.range));
}

export type EaPhase = 'summon' | 'draw' | 'release' | 'wake';
export interface EaStatus {
  phase: EaPhase | null;
  cooldown: number; // 0 = ready, 1 = just paid
  hasMana: boolean;
}
