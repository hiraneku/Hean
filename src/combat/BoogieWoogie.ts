import * as THREE from 'three';
import {
  BOOGIE_WOOGIE as BW,
  type BoogieEntityKind,
  type BoogieIntentMode,
  type BoogieSmartReason,
  type BoogieStatus,
  type BoogieStepOutcome,
  type BoogieTargetCandidate,
  type BoogieTrapZone,
} from '../spells/BoogieWoogieConfig.ts';
import { DECK_ORDER, type DeckId } from '../spells/SpellTypes.ts';
import type { BoxObstacle } from '../types/game.ts';

export interface CursedPebble {
  readonly id: string;
  readonly pos: THREE.Vector3;
  readonly vel: THREE.Vector3;
  age: number;
  readonly maxAge: number;
  spin: number;
  bounces: number;
  active: boolean;
}

export interface ImbuedObstacleEntry {
  obstacle: BoxObstacle;
  remaining: number;
  anchorPoint: THREE.Vector3;
}

export interface BoogieRaycastHit {
  point: THREE.Vector3;
  normal: THREE.Vector3;
  distance: number;
}

export interface BoogieStepContext {
  deckId: DeckId;
  equipped: boolean;
  canAct: boolean;
  hasMana: boolean;
  pressed: boolean;
  held: boolean;
  rawDt: number;
  simDt: number;
  cooldownRate: number;
  eyePos: THREE.Vector3;
  aimDir: THREE.Vector3;
  playerCandidate: BoogieTargetCandidate;
  candidates: readonly BoogieTargetCandidate[];
  blindspotActive: boolean;
  threatNear?: boolean;
  bossPos?: THREE.Vector3 | null;
  trapZones?: readonly BoogieTrapZone[];
  raycast?: (origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number) => BoogieRaycastHit | null;
  onAimStart?: () => void;
}

interface DeckBoogieState {
  charges: number;
  rechargeTimer: number;
}

export interface BoogiePreviewState {
  active: boolean;
  anchorId: string | null;
  anchorPos: THREE.Vector3 | null;
  anchorRadius: number;
  anchorLabel: string | null;
  targetId: string | null;
  targetPos: THREE.Vector3 | null;
  targetRadius: number;
  targetLabel: string | null;
  isFeintPreview: boolean;
}

export interface BoogieIntentPreview {
  active: boolean;
  mode: BoogieIntentMode;
  label: string | null;
  primaryPos: THREE.Vector3 | null;
  primaryRadius: number;
  secondaryPos: THREE.Vector3 | null;
}

interface SmartTapPlan {
  kind: 'swap' | 'feint';
  entityA?: BoogieTargetCandidate;
  entityB?: BoogieTargetCandidate;
  tacticalPair?: boolean;
  smartReason?: BoogieSmartReason;
  intentMode: BoogieIntentMode;
  intentLabel: string | null;
}

export class BoogieWoogie {
  private readonly decks: Record<DeckId, DeckBoogieState> = {
    A: { charges: BW.maxCharges, rechargeTimer: 0 },
    B: { charges: BW.maxCharges, rechargeTimer: 0 },
    C: { charges: BW.maxCharges, rechargeTimer: 0 },
    D: { charges: BW.maxCharges, rechargeTimer: 0 },
  };

  public readonly pebbles: CursedPebble[] = [];
  private readonly imbuedObstacles = new Map<BoxObstacle, ImbuedObstacleEntry>();
  private nextPebbleSeq = 1;

  private holding = false;
  private holdTime = 0;
  private aimCueFired = false;
  private lockedAnchorId: string | null = null;
  private chainLockTimer = 0;
  private feintLockTimer = 0;

  // 530,000 IQ Polyrhythm & Conditioning State
  private rhythmStacks = 0;
  private rhythmTimer = 0;
  private lastSwapKind: BoogieEntityKind | null = null;

  private conditioningStacks = 0;
  private conditioningTimer = 0;

  private preview: BoogiePreviewState = {
    active: false,
    anchorId: null,
    anchorPos: null,
    anchorRadius: 1.5,
    anchorLabel: null,
    targetId: null,
    targetPos: null,
    targetRadius: 1.5,
    targetLabel: null,
    isFeintPreview: false,
  };

  private intent: BoogieIntentPreview = {
    active: false,
    mode: 'feint',
    label: null,
    primaryPos: null,
    primaryRadius: 1.4,
    secondaryPos: null,
  };

  public get isTacticalAiming(): boolean {
    return this.holding && this.holdTime >= BW.holdThreshold;
  }

  public get previewState(): Readonly<BoogiePreviewState> {
    return this.preview;
  }

  public get intentState(): Readonly<BoogieIntentPreview> {
    return this.intent;
  }

  public get imbuedList(): ReadonlyMap<BoxObstacle, ImbuedObstacleEntry> {
    return this.imbuedObstacles;
  }

  public reset(): void {
    for (const id of DECK_ORDER) {
      this.decks[id].charges = BW.maxCharges;
      this.decks[id].rechargeTimer = 0;
    }
    this.pebbles.length = 0;
    this.imbuedObstacles.clear();
    this.cancelHold();
    this.chainLockTimer = 0;
    this.feintLockTimer = 0;
    this.rhythmStacks = 0;
    this.rhythmTimer = 0;
    this.lastSwapKind = null;
    this.conditioningStacks = 0;
    this.conditioningTimer = 0;
    this.clearIntent();
  }

  private clearIntent(): void {
    this.intent.active = false;
    this.intent.mode = 'feint';
    this.intent.label = null;
    this.intent.primaryPos = null;
    this.intent.secondaryPos = null;
  }

  public cancelHold(): void {
    this.holding = false;
    this.holdTime = 0;
    this.aimCueFired = false;
    this.lockedAnchorId = null;
    this.preview.active = false;
    this.preview.anchorId = null;
    this.preview.anchorPos = null;
    this.preview.anchorLabel = null;
    this.preview.targetId = null;
    this.preview.targetPos = null;
    this.preview.targetLabel = null;
    this.preview.isFeintPreview = false;
  }

  /** Refunds +1 Clap charge immediately (e.g. on Perfect Clap Dodge). */
  public refundCharge(deckId: DeckId): void {
    const st = this.decks[deckId];
    if (st.charges < BW.maxCharges) {
      st.charges++;
      if (st.charges >= BW.maxCharges) {
        st.rechargeTimer = 0;
      }
    }
  }

  /** Imbues an arena rock/pillar with the player's Cursed Energy on magic hit. */
  public imbueObstacle(obstacle: BoxObstacle, hitPoint?: THREE.Vector3): void {
    if (obstacle.intact === false) return;
    const anchor = hitPoint ? hitPoint.clone() : obstacle.center.clone();
    const existing = this.imbuedObstacles.get(obstacle);
    if (existing) {
      existing.remaining = BW.imbueDuration;
      existing.anchorPoint.copy(anchor);
      return;
    }
    if (this.imbuedObstacles.size >= 8) {
      const oldest = this.imbuedObstacles.keys().next().value;
      if (oldest) this.imbuedObstacles.delete(oldest);
    }
    this.imbuedObstacles.set(obstacle, {
      obstacle,
      remaining: BW.imbueDuration,
      anchorPoint: anchor,
    });
  }

  /** Throws a high-speed Cursed-Energy-imbued pebble along the player's aim vector. */
  public throwCursedPebble(origin: THREE.Vector3, aimDir: THREE.Vector3): CursedPebble {
    while (this.pebbles.length >= BW.maxPebbles) {
      this.pebbles.shift();
    }
    const dir = aimDir.clone().normalize();
    const vel = dir.clone().multiplyScalar(BW.pebbleSpeed);
    vel.y += 4.5;
    const pebble: CursedPebble = {
      id: `pebble_${this.nextPebbleSeq++}`,
      pos: origin.clone().addScaledVector(dir, 1.8),
      vel,
      age: 0,
      maxAge: BW.pebbleLifetime,
      spin: 0,
      bounces: 0,
      active: true,
    };
    this.pebbles.push(pebble);
    return pebble;
  }

  /**
   * Builds swappable candidates for active Cursed Pebbles, imbued arena rocks,
   * and Dismantle-sliced glowing stumps (`obs.slicedCount > 0`).
   */
  public buildInternalCandidates(allObstacles: readonly BoxObstacle[]): BoogieTargetCandidate[] {
    const list: BoogieTargetCandidate[] = [];
    const seenObs = new Set<BoxObstacle>();

    for (const p of this.pebbles) {
      if (!p.active) continue;
      list.push({
        id: p.id,
        kind: 'pebble',
        label: 'CURSED PEBBLE',
        pos: p.pos.clone(),
        radius: BW.pebbleRadius,
        applySwap: (newPos) => {
          p.pos.copy(newPos);
          p.vel.multiplyScalar(0.32);
        },
      });
    }

    const pushObstacleCandidate = (obs: BoxObstacle, anchorRef?: THREE.Vector3) => {
      if (seenObs.has(obs) || obs.intact === false || !allObstacles.includes(obs)) return;
      seenObs.add(obs);
      const movablePillar = !obs.eaBedrock && obs.size.x <= 12.5 && obs.size.z <= 12.5 && obs.size.y <= 34;
      const swapPos = movablePillar
        ? obs.center.clone()
        : (anchorRef ? anchorRef.clone() : obs.center.clone());
      list.push({
        id: `imbued_${obs.mesh.uuid}`,
        kind: 'rubble',
        label: 'CURSED ROCK',
        pos: swapPos,
        radius: Math.max(1.4, Math.min(obs.size.x, obs.size.z) * 0.5),
        applySwap: (newPos) => {
          if (movablePillar) {
            const safeY = Math.max(obs.size.y * 0.5, newPos.y);
            obs.center.set(newPos.x, safeY, newPos.z);
            obs.mesh.position.copy(obs.center);
            obs.mesh.updateMatrixWorld(true);
            obs.box.setFromCenterAndSize(obs.center, obs.size);
            if (anchorRef) anchorRef.copy(obs.center);
          } else if (anchorRef) {
            anchorRef.copy(newPos);
          }
        },
      });
    };

    for (const [obs, entry] of this.imbuedObstacles) {
      pushObstacleCandidate(obs, entry.anchorPoint);
    }

    for (const obs of allObstacles) {
      if ((obs.slicedCount ?? 0) > 0 && obs.intact !== false) {
        pushObstacleCandidate(obs);
      }
    }

    return list;
  }

  /**
   * Smart two-tier target acquisition:
   * 1. Precision Crosshair Cone (~16.5 deg): lets you snipe specific projectiles, funnels, pebbles, or rubble.
   * 2. Wide Combat Cone: smoothly catches Boss/pebbles during high-speed 3D aerial maneuvers.
   */
  public pickAimTarget(
    eyePos: THREE.Vector3,
    aimDir: THREE.Vector3,
    candidates: readonly BoogieTargetCandidate[],
    excludeId: string | null = null,
    allowWideCombatFallback = true
  ): BoogieTargetCandidate | null {
    const dir = aimDir.clone().normalize();
    const toCand = new THREE.Vector3();

    let bestPrecision: BoogieTargetCandidate | null = null;
    let bestPrecisionScore = Infinity;

    let bestWide: BoogieTargetCandidate | null = null;
    let bestWideScore = Infinity;

    for (const c of candidates) {
      if (c.id === excludeId || c.kind === 'player') continue;
      toCand.subVectors(c.pos, eyePos);
      const dist = toCand.length();
      if (dist < 0.4 || dist > BW.range) continue;

      const invDist = 1 / dist;
      const dot = toCand.dot(dir) * invDist;

      const precisionCos = c.kind === 'projectile' || c.kind === 'pebble' || c.kind === 'funnel' ? 0.948 : 0.958;
      if (dot >= precisionCos) {
        const perp = Math.sqrt(Math.max(0, 1 - dot * dot)) * dist;
        const kindWeight =
          c.kind === 'fuga' ? 0.78 :
          c.kind === 'pebble' ? 0.82 :
          c.kind === 'projectile' ? 0.86 :
          c.kind === 'funnel' ? 0.88 :
          c.kind === 'rubble' ? 0.92 : 0.95;
        const score = (perp / Math.max(8, dist * 0.45 + c.radius * 2)) * kindWeight;
        if (score < bestPrecisionScore) {
          bestPrecisionScore = score;
          bestPrecision = c;
        }
      }

      if (allowWideCombatFallback) {
        const minDot =
          c.kind === 'boss' ? 0.36 :
          c.kind === 'pebble' ? 0.62 :
          c.kind === 'fuga' ? 0.68 : 0.80;
        if (dot >= minDot) {
          const anglePenalty = (1 - dot) * (c.kind === 'boss' ? 1.0 : 1.45);
          const distPenalty = (dist / BW.range) * 0.22;
          const score = anglePenalty + distPenalty;
          if (score < bestWideScore) {
            bestWideScore = score;
            bestWide = c;
          }
        }
      }
    }

    return bestPrecision ?? bestWide;
  }

  /**
   * 530,000 IQ Smart Tap Planner:
   * Evaluates live battlefield geometry to pick the highest-IQ transposition on a single TAP!
   */
  private evaluateSmartTapPlan(ctx: BoogieStepContext): SmartTapPlan {
    const dir = ctx.aimDir.clone().normalize();
    const bossCand = ctx.candidates.find((c) => c.kind === 'boss') ?? null;
    const bossInRange = bossCand && bossCand.pos.distanceTo(ctx.eyePos) <= BW.range ? bossCand : null;

    // 1. AUTO-COUNTER RESCUE: Incoming lethal Boss projectile/beam -> prioritize Player <-> Boss!
    if (ctx.threatNear && bossInRange) {
      const toBoss = bossInRange.pos.clone().sub(ctx.eyePos).normalize();
      if (toBoss.dot(dir) >= -0.25) {
        return {
          kind: 'swap',
          entityA: ctx.playerCandidate,
          entityB: bossInRange,
          tacticalPair: false,
          smartReason: 'counter_rescue',
          intentMode: 'counter',
          intentLabel: 'COUNTER SWAP',
        };
      }
    }

    // 2. MISSED-ULT "DELIVERY CLAP": Rescue an off-course/overshot Player Finisher (Fuga / Heavy Orb)!
    if (bossInRange) {
      const toBossFromEye = bossInRange.pos.clone().sub(ctx.eyePos);
      const bossAimDot = toBossFromEye.lengthSq() > 0.01 ? toBossFromEye.clone().normalize().dot(dir) : -1;

      for (const fin of ctx.candidates) {
        if (!fin.isFinisher || fin.team !== 'player' || !fin.vel || fin.vel.lengthSq() < 1) continue;
        if (fin.pos.distanceTo(ctx.eyePos) > BW.range) continue;

        const vDir = fin.vel.clone().normalize();
        const finToBoss = bossInRange.pos.clone().sub(fin.pos);
        const distToBoss = finToBoss.length();
        if (distToBoss < bossInRange.radius + 2.2) continue; // Already about to hit Boss naturally!

        const forwardProj = finToBoss.dot(vDir);
        const closestPt = fin.pos.clone().addScaledVector(vDir, Math.max(0, forwardProj));
        const missDist = closestPt.distanceTo(bossInRange.pos);
        const isMissing = forwardProj < 0 || missDist > bossInRange.radius + 4.2;
        if (!isMissing) continue;

        const finAimDot = fin.pos.clone().sub(ctx.eyePos).normalize().dot(dir);
        if (bossAimDot < 0.42 && finAimDot < 0.55) continue;

        // 2A. Best Delivery: Swap Missed Finisher <-> Relay Anchor (Funnel / Pebble / Rubble) near Boss!
        const playerToBossDir = toBossFromEye.clone().normalize();
        let bestRelay: BoogieTargetCandidate | null = null;
        let bestRelayScore = Infinity;
        for (const rel of ctx.candidates) {
          if (rel.id === fin.id || rel.kind === 'boss' || rel.kind === 'player') continue;
          if (rel.pos.distanceTo(ctx.eyePos) > BW.range) continue;
          const dBoss = rel.pos.distanceTo(bossInRange.pos);
          if (dBoss > 30 || dBoss < 1.2) continue;
          const behindBonus = rel.pos.clone().sub(bossInRange.pos).normalize().dot(playerToBossDir) > 0.15 ? -5.0 : 0;
          const score = dBoss + behindBonus;
          if (score < bestRelayScore) {
            bestRelayScore = score;
            bestRelay = rel;
          }
        }
        if (bestRelay) {
          return {
            kind: 'swap',
            entityA: fin,
            entityB: bestRelay,
            tacticalPair: true,
            smartReason: 'finisher_delivery',
            intentMode: 'delivery',
            intentLabel: `DELIVER ${fin.label}`,
          };
        }

        // 2B. Second Delivery Option: Swap Boss <-> Object directly in front of the missed Finisher's nose!
        for (const ahead of ctx.candidates) {
          if (ahead.id === fin.id || ahead.kind === 'boss' || ahead.kind === 'player') continue;
          const relVec = ahead.pos.clone().sub(fin.pos);
          const along = relVec.dot(vDir);
          if (along < 3.5 || along > 46) continue;
          const perp = relVec.clone().addScaledVector(vDir, -along).length();
          if (perp <= 8.5) {
            return {
              kind: 'swap',
              entityA: bossInRange,
              entityB: ahead,
              tacticalPair: true,
              smartReason: 'finisher_delivery',
              intentMode: 'delivery',
              intentLabel: `INTERCEPT ${fin.label}`,
            };
          }
        }
      }
    }

    // 3. CROSS-SPELL TRAP ZONE PULL (Malevolent Shrine / Freeze Time / Crush Column):
    // If Boss escaped an active hazard zone while a swappable object sits inside it, yank Boss back in!
    if (bossInRange && ctx.trapZones && ctx.trapZones.length > 0) {
      const bossAimDot = bossInRange.pos.clone().sub(ctx.eyePos).normalize().dot(dir);
      // Trigger whenever aiming at Boss (unless deliberately sniping a separate off-axis precision object)
      const directPrecision = this.pickAimTarget(ctx.eyePos, dir, ctx.candidates, null, false);
      if (bossAimDot >= 0.55 && (!directPrecision || directPrecision.kind === 'boss')) {
        for (const zone of ctx.trapZones) {
          const bossDistToZone = bossInRange.pos.distanceTo(zone.center);
          if (bossDistToZone <= zone.radius) continue; // Boss is already inside the trap!
          let bestInside: BoogieTargetCandidate | null = null;
          let bestCenterDist = Infinity;
          for (const c of ctx.candidates) {
            if (c.kind === 'boss' || c.kind === 'player') continue;
            if (c.pos.distanceTo(ctx.eyePos) > BW.range) continue;
            const dZone = c.pos.distanceTo(zone.center);
            if (dZone <= zone.radius * 0.9 && dZone < bestCenterDist) {
              bestCenterDist = dZone;
              bestInside = c;
            }
          }
          if (bestInside) {
            return {
              kind: 'swap',
              entityA: bossInRange,
              entityB: bestInside,
              tacticalPair: true,
              smartReason: 'trap_zone',
              intentMode: 'trap',
              intentLabel: `${zone.label} TRAP`,
            };
          }
        }
      }
    }

    // 4. STANDARD PRECISION / COMBAT SWAP (Player <-> Target)
    const target = this.pickAimTarget(ctx.eyePos, dir, ctx.candidates, ctx.playerCandidate.id, true);
    if (target) {
      return {
        kind: 'swap',
        entityA: ctx.playerCandidate,
        entityB: target,
        tacticalPair: false,
        smartReason: 'normal',
        intentMode: 'swap',
        intentLabel: target.label,
      };
    }

    // 5. OPEN SKY -> ZERO-COST FEINT CLAP + SMART PEBBLE TOSS!
    return {
      kind: 'feint',
      intentMode: 'feint',
      intentLabel: this.conditioningStacks >= BW.mindgameBreakThreshold ? '530K IQ FEINT!' : 'FEINT + PEBBLE',
    };
  }

  private findTrapSuggestionForBoss(
    boss: BoogieTargetCandidate,
    eyePos: THREE.Vector3,
    candidates: readonly BoogieTargetCandidate[],
    trapZones?: readonly BoogieTrapZone[]
  ): BoogieTargetCandidate | null {
    if (!trapZones || trapZones.length === 0) return null;
    for (const zone of trapZones) {
      if (boss.pos.distanceTo(zone.center) <= zone.radius) continue;
      let best: BoogieTargetCandidate | null = null;
      let bestDist = Infinity;
      for (const c of candidates) {
        if (c.id === boss.id || c.kind === 'player') continue;
        if (c.pos.distanceTo(eyePos) > BW.range) continue;
        const d = c.pos.distanceTo(zone.center);
        if (d <= zone.radius * 0.9 && d < bestDist) {
          bestDist = d;
          best = c;
        }
      }
      if (best) return best;
    }
    return null;
  }

  public step(ctx: BoogieStepContext): BoogieStepOutcome {
    const { rawDt, simDt, cooldownRate } = ctx;

    // Decay Polyrhythm & Conditioning timers
    if (this.rhythmTimer > 0) {
      this.rhythmTimer = Math.max(0, this.rhythmTimer - simDt);
      if (this.rhythmTimer <= 0) {
        this.rhythmStacks = 0;
        this.lastSwapKind = null;
      }
    }
    if (this.conditioningTimer > 0) {
      this.conditioningTimer = Math.max(0, this.conditioningTimer - simDt);
      if (this.conditioningTimer <= 0) {
        this.conditioningStacks = 0;
      }
    }

    // 1. Recharge all 7 deck charges independently (accelerated by Polyrhythm stacks!)
    const rhythmMult = 1 + this.rhythmStacks * BW.rhythmRechargeBonusPerStack;
    for (const id of DECK_ORDER) {
      const st = this.decks[id];
      if (st.charges < BW.maxCharges) {
        st.rechargeTimer -= simDt * cooldownRate * rhythmMult;
        while (st.charges < BW.maxCharges && st.rechargeTimer <= 0) {
          st.charges++;
          st.rechargeTimer = st.charges < BW.maxCharges ? st.rechargeTimer + BW.rechargeDuration : 0;
        }
      } else {
        st.rechargeTimer = 0;
      }
    }

    this.chainLockTimer = Math.max(0, this.chainLockTimer - rawDt);
    this.feintLockTimer = Math.max(0, this.feintLockTimer - rawDt);

    // 2. Step Cursed Pebbles (with Smart Flank Ricochet toward Boss blindspot!) & Imbued Obstacles
    const inferredBossPos = ctx.bossPos ?? ctx.candidates.find((c) => c.kind === 'boss')?.pos ?? null;
    this.stepPebbles(simDt, ctx.raycast, inferredBossPos, ctx.playerCandidate.pos);
    for (const [obs, entry] of this.imbuedObstacles) {
      entry.remaining -= simDt;
      if (entry.remaining <= 0 || obs.intact === false) {
        this.imbuedObstacles.delete(obs);
      }
    }

    if (!ctx.equipped || !ctx.canAct) {
      if (this.holding) this.cancelHold();
      this.clearIntent();
      return null;
    }

    const deck = this.decks[ctx.deckId];
    const canSpendSwap = deck.charges > 0 && ctx.hasMana && this.chainLockTimer <= 0;
    const allById = new Map<string, BoogieTargetCandidate>();
    allById.set(ctx.playerCandidate.id, ctx.playerCandidate);
    for (const c of ctx.candidates) allById.set(c.id, c);

    // Update Live Pre-Clap Intent Indicator every frame!
    const livePlan = this.evaluateSmartTapPlan(ctx);
    if (!this.isTacticalAiming) {
      this.intent.mode = livePlan.intentMode;
      this.intent.label = livePlan.intentLabel;
      if (livePlan.kind === 'swap' && livePlan.entityB) {
        const focusTarget =
          livePlan.entityA && livePlan.entityA.kind !== 'player' ? livePlan.entityA : livePlan.entityB;
        const secondTarget =
          livePlan.entityA && livePlan.entityA.kind !== 'player' ? livePlan.entityB : null;
        this.intent.active = true;
        this.intent.primaryPos = focusTarget.pos.clone();
        this.intent.primaryRadius = focusTarget.radius;
        this.intent.secondaryPos = secondTarget ? secondTarget.pos.clone() : null;
      } else {
        this.intent.active = false;
        this.intent.primaryPos = null;
        this.intent.secondaryPos = null;
      }
    } else {
      this.intent.active = false;
    }

    // 3. Begin press / hold
    if (!this.holding && (ctx.pressed || ctx.held) && (canSpendSwap || (ctx.pressed && this.feintLockTimer <= 0))) {
      if (!canSpendSwap) {
        return this.triggerFeint(ctx, this.pebbles.length === 0);
      }
      this.holding = true;
      this.holdTime = 0;
      this.aimCueFired = false;
      const initialAim = this.pickAimTarget(ctx.eyePos, ctx.aimDir, ctx.candidates, null, true);
      this.lockedAnchorId = initialAim ? initialAim.id : ctx.playerCandidate.id;
    }

    if (!this.holding) return null;

    this.holdTime += rawDt;
    const tactical = this.holdTime >= BW.holdThreshold;

    if (tactical && ctx.held) {
      if (!this.aimCueFired) {
        this.aimCueFired = true;
        ctx.onAimStart?.();
      }
      const anchor = (this.lockedAnchorId ? allById.get(this.lockedAnchorId) : null) ?? ctx.playerCandidate;
      let partner = this.pickAimTarget(ctx.eyePos, ctx.aimDir, ctx.candidates, anchor.id, true);
      if (!partner && anchor.kind === 'boss') {
        partner = this.findTrapSuggestionForBoss(anchor, ctx.eyePos, ctx.candidates, ctx.trapZones);
      }
      if (!partner && anchor.id !== ctx.playerCandidate.id && ctx.aimDir.y < -0.55) {
        partner = ctx.playerCandidate;
      }

      this.preview.active = true;
      this.preview.anchorId = anchor.id;
      this.preview.anchorPos = anchor.pos.clone();
      this.preview.anchorRadius = anchor.radius;
      this.preview.anchorLabel = anchor.label;
      this.preview.targetId = partner ? partner.id : null;
      this.preview.targetPos = partner ? partner.pos.clone() : null;
      this.preview.targetRadius = partner ? partner.radius : 1.2;
      this.preview.targetLabel = partner ? partner.label : 'FEINT CLAP';
      this.preview.isFeintPreview = !partner;

      if (this.holdTime < BW.maxHoldDuration) {
        return null;
      }
    }

    if (ctx.held && this.holdTime < BW.maxHoldDuration) {
      return null;
    }

    // 4. Released (or reached maxHoldDuration): Resolve Clap!
    const wasTactical = tactical;
    const anchorId = this.lockedAnchorId;
    this.cancelHold();

    if (!canSpendSwap) {
      if (this.feintLockTimer <= 0) {
        return this.triggerFeint(ctx, false);
      }
      return null;
    }

    if (!wasTactical) {
      // SMART QUICK TAP (< 0.16s)
      if (livePlan.kind === 'swap' && livePlan.entityA && livePlan.entityB) {
        return this.executePairSwap(
          deck,
          livePlan.entityA,
          livePlan.entityB,
          Boolean(livePlan.tacticalPair),
          livePlan.smartReason ?? 'normal'
        );
      }
      if (this.feintLockTimer > 0) return null;
      return this.triggerFeint(ctx, true);
    }

    // TACTICAL PAIR RELEASE (>= 0.16s): Anchor A <-> Target B (or Intentional Zero-Cost Feint Clap!)
    const anchor = (anchorId ? allById.get(anchorId) : null) ?? ctx.playerCandidate;
    let partner = this.pickAimTarget(ctx.eyePos, ctx.aimDir, ctx.candidates, anchor.id, true);
    if (!partner && anchor.kind === 'boss') {
      partner = this.findTrapSuggestionForBoss(anchor, ctx.eyePos, ctx.candidates, ctx.trapZones);
    }
    if (!partner && anchor.id !== ctx.playerCandidate.id && ctx.aimDir.y < -0.55) {
      partner = ctx.playerCandidate;
    }

    if (!partner || partner.id === anchor.id) {
      return this.triggerFeint(ctx, false, 0.65);
    }

    return this.executePairSwap(deck, anchor, partner, true, 'tactical_pair');
  }

  private triggerFeint(
    ctx: BoogieStepContext,
    spawnPebble: boolean,
    cooldownScale = 1.0
  ): BoogieStepOutcome {
    this.feintLockTimer = BW.feintCooldown * cooldownScale;
    if (spawnPebble) {
      this.throwCursedPebble(ctx.eyePos, ctx.aimDir);
    }
    const mindgameBreak = this.conditioningStacks >= BW.mindgameBreakThreshold;
    if (mindgameBreak) {
      this.conditioningStacks = 0;
      this.conditioningTimer = 0;
    }
    return {
      kind: 'feint',
      origin: ctx.playerCandidate.pos.clone(),
      pebbleSpawned: spawnPebble,
      mindgameBreak,
    };
  }

  private executePairSwap(
    deck: DeckBoogieState,
    entityA: BoogieTargetCandidate,
    entityB: BoogieTargetCandidate,
    tacticalPair: boolean,
    smartReason: BoogieSmartReason
  ): BoogieStepOutcome {
    const posA = entityA.pos.clone();
    const posB = entityB.pos.clone();

    // Update Polyrhythm & Conditioning BEFORE applying swap so Boss receives live disorient modifiers!
    const directPlayerBoss =
      (entityA.kind === 'player' && entityB.kind === 'boss') ||
      (entityA.kind === 'boss' && entityB.kind === 'player');
    const characteristicKind: BoogieEntityKind =
      entityA.kind !== 'player' ? entityA.kind : entityB.kind;

    let adaptedPenalty = 0;
    if (directPlayerBoss) {
      if (this.lastSwapKind === 'boss' && !tacticalPair && smartReason === 'normal') {
        this.rhythmStacks = 0;
      } else if (this.lastSwapKind !== null) {
        this.rhythmStacks = Math.min(BW.maxRhythmStacks, this.rhythmStacks + 1);
      }
      if (this.conditioningStacks >= BW.maxConditioningStacks && smartReason === 'normal') {
        adaptedPenalty = 0.22;
      }
      this.conditioningStacks = Math.min(BW.maxConditioningStacks, this.conditioningStacks + 1);
      this.conditioningTimer = BW.conditioningDecayTime;
    } else {
      if (this.lastSwapKind !== characteristicKind || tacticalPair) {
        this.rhythmStacks = Math.min(BW.maxRhythmStacks, this.rhythmStacks + 1);
      }
      if (this.conditioningTimer > 0) {
        this.conditioningTimer = Math.min(BW.conditioningDecayTime, this.conditioningTimer + 2.0);
      }
    }
    this.lastSwapKind = characteristicKind;
    this.rhythmTimer = BW.rhythmWindow;

    entityA.applySwap(posB, posA, entityB.kind);
    entityB.applySwap(posA, posB, entityA.kind);

    deck.charges = Math.max(0, deck.charges - 1);
    if (deck.rechargeTimer <= 0) {
      deck.rechargeTimer = BW.rechargeDuration;
    }
    this.chainLockTimer = BW.chainLock;

    const disorientBonus = this.rhythmStacks * BW.rhythmDisorientBonusPerStack;

    return {
      kind: 'swap',
      entityA: { id: entityA.id, kind: entityA.kind, label: entityA.label, from: posA, to: posB },
      entityB: { id: entityB.id, kind: entityB.kind, label: entityB.label, from: posB, to: posA },
      tacticalPair,
      smartReason,
      rhythmStacks: this.rhythmStacks,
      disorientBonus,
      adaptedPenalty,
    };
  }

  /**
   * Simulates Cursed Pebbles with 530,000 IQ Smart Flank Ricochet:
   * Bouncing a pebble off the floor or a monolith near the Boss curves its rebound
   * toward the Boss's unshielded back flank (`bossPos + awayFromPlayer * 10.5m`)!
   */
  private stepPebbles(
    dt: number,
    raycast?: (origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number) => BoogieRaycastHit | null,
    bossPos?: THREE.Vector3 | null,
    playerPos?: THREE.Vector3 | null
  ): void {
    if (dt <= 0) return;
    const stepVec = new THREE.Vector3();
    for (let i = this.pebbles.length - 1; i >= 0; i--) {
      const p = this.pebbles[i];
      p.age += dt;
      if (!p.active || p.age >= p.maxAge) {
        this.pebbles.splice(i, 1);
        continue;
      }
      p.vel.y -= BW.pebbleGravity * dt;
      p.spin += dt * 11;
      stepVec.copy(p.vel).multiplyScalar(dt);
      const dist = stepVec.length();
      if (dist > 1e-5 && raycast) {
        const dir = stepVec.clone().divideScalar(dist);
        const hit = raycast(p.pos, dir, dist + BW.pebbleRadius);
        if (hit) {
          p.pos.copy(hit.point).addScaledVector(hit.normal, BW.pebbleRadius + 0.08);
          const vn = p.vel.dot(hit.normal);
          if (vn < 0) p.vel.addScaledVector(hit.normal, -1.58 * vn);
          p.vel.multiplyScalar(0.72);
          p.bounces++;
          this.applySmartFlankRicochet(p, bossPos, playerPos);
          continue;
        }
      }
      p.pos.add(stepVec);
      if (p.pos.y < BW.pebbleRadius + 0.15) {
        p.pos.y = BW.pebbleRadius + 0.15;
        if (p.vel.y < 0) {
          p.vel.y = -p.vel.y * 0.54;
          p.vel.x *= 0.80;
          p.vel.z *= 0.80;
          p.bounces++;
          this.applySmartFlankRicochet(p, bossPos, playerPos);
        }
      }
    }
  }

  private applySmartFlankRicochet(
    pebble: CursedPebble,
    bossPos?: THREE.Vector3 | null,
    playerPos?: THREE.Vector3 | null
  ): void {
    if (!bossPos || pebble.bounces > 2) return;
    const distToBoss = pebble.pos.distanceTo(bossPos);
    if (distToBoss > BW.flankRicochetRange || distToBoss < 3.0) return;

    const awayFromPlayer = new THREE.Vector3(0, 0, -1);
    if (playerPos) {
      awayFromPlayer.subVectors(bossPos, playerPos);
      awayFromPlayer.y = 0;
      if (awayFromPlayer.lengthSq() < 1e-4) awayFromPlayer.set(0, 0, -1);
      else awayFromPlayer.normalize();
    }

    const blindspotGoal = bossPos
      .clone()
      .addScaledVector(awayFromPlayer, BW.flankOffsetDist)
      .add(new THREE.Vector3(0, 2.8, 0));
    const toBlindspot = blindspotGoal.sub(pebble.pos);
    const goalDist = toBlindspot.length();
    if (goalDist < 1.0) return;
    toBlindspot.divideScalar(goalDist);

    const speed = Math.max(64, pebble.vel.length());
    const curDir = speed > 1e-4 ? pebble.vel.clone().normalize() : toBlindspot.clone();
    curDir.lerp(toBlindspot, BW.flankRicochetAssist).normalize();
    pebble.vel.copy(curDir.multiplyScalar(speed));
    pebble.vel.y = Math.max(pebble.vel.y, 10.5);
  }

  public status(deckId: DeckId, blindspotActive: boolean): BoogieStatus {
    const st = this.decks[deckId];
    const cooldownRatio =
      st.charges > 0
        ? 0
        : Math.max(0, Math.min(1, st.rechargeTimer / BW.rechargeDuration));
    return {
      charges: st.charges,
      maxCharges: BW.maxCharges,
      cooldownRatio,
      aiming: this.isTacticalAiming,
      feintReady: this.isTacticalAiming && this.preview.isFeintPreview,
      anchorLabel: this.preview.active ? this.preview.anchorLabel : null,
      targetLabel: this.preview.active ? this.preview.targetLabel : null,
      blindspotActive,
      hasPebble: this.pebbles.length > 0,
      rhythmStacks: this.rhythmStacks,
      conditioningStacks: this.conditioningStacks,
      mindgamePrimed: this.conditioningStacks >= BW.mindgameBreakThreshold,
      intentMode: this.intent.mode,
      intentLabel: this.intent.label,
    };
  }
}
