import * as THREE from 'three';
import {
  BOOGIE_WOOGIE as BW,
  type BoogieStatus,
  type BoogieStepOutcome,
  type BoogieTargetCandidate,
} from '../spells/BoogieWoogieConfig.ts';
import type { DeckId } from '../spells/SpellTypes.ts';
import type { BoxObstacle } from '../types/game.ts';

export interface CursedPebble {
  readonly id: string;
  readonly pos: THREE.Vector3;
  readonly vel: THREE.Vector3;
  age: number;
  readonly maxAge: number;
  spin: number;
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
  raycast?: (origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number) => BoogieRaycastHit | null;
  onAimStart?: () => void;
}

interface DeckBoogieState {
  charges: number;
  rechargeTimer: number;
}

export interface BoogiePreviewState {
  active: boolean;
  anchorPos: THREE.Vector3 | null;
  anchorRadius: number;
  anchorLabel: string | null;
  targetPos: THREE.Vector3 | null;
  targetRadius: number;
  targetLabel: string | null;
  isFeintPreview: boolean;
}

export class BoogieWoogie {
  private readonly decks: Record<DeckId, DeckBoogieState> = {
    A: { charges: BW.maxCharges, rechargeTimer: 0 },
    B: { charges: BW.maxCharges, rechargeTimer: 0 },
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

  private preview: BoogiePreviewState = {
    active: false,
    anchorPos: null,
    anchorRadius: 1.5,
    anchorLabel: null,
    targetPos: null,
    targetRadius: 1.5,
    targetLabel: null,
    isFeintPreview: false,
  };

  public get isTacticalAiming(): boolean {
    return this.holding && this.holdTime >= BW.holdThreshold;
  }

  public get previewState(): Readonly<BoogiePreviewState> {
    return this.preview;
  }

  public get imbuedList(): ReadonlyMap<BoxObstacle, ImbuedObstacleEntry> {
    return this.imbuedObstacles;
  }

  public reset(): void {
    for (const id of ['A', 'B'] as const) {
      this.decks[id].charges = BW.maxCharges;
      this.decks[id].rechargeTimer = 0;
    }
    this.pebbles.length = 0;
    this.imbuedObstacles.clear();
    this.cancelHold();
    this.chainLockTimer = 0;
    this.feintLockTimer = 0;
  }

  public cancelHold(): void {
    this.holding = false;
    this.holdTime = 0;
    this.aimCueFired = false;
    this.lockedAnchorId = null;
    this.preview.active = false;
    this.preview.anchorPos = null;
    this.preview.targetPos = null;
    this.preview.anchorLabel = null;
    this.preview.targetLabel = null;
    this.preview.isFeintPreview = false;
  }

  public refundCharge(deckId: DeckId): void {
    const st = this.decks[deckId];
    st.charges = Math.min(BW.maxCharges, st.charges + 1);
    if (st.charges >= BW.maxCharges) st.rechargeTimer = 0;
  }

  /** Imbues an arena rock/pillar with residual Cobalt Cursed Energy when struck by player magic. */
  public imbueObstacle(obstacle: BoxObstacle, hitPoint?: THREE.Vector3): void {
    if (obstacle.intact === false || obstacle.eaBedrock) return;
    const anchor = hitPoint
      ? obstacle.center.clone().lerp(hitPoint, 0.35)
      : obstacle.center.clone();
    anchor.y = Math.max(2.2, Math.min(obstacle.center.y + obstacle.size.y * 0.5 + 1.8, anchor.y));
    this.imbuedObstacles.set(obstacle, {
      obstacle,
      remaining: BW.imbueDuration,
      anchorPoint: anchor,
    });
  }

  /** Spawns a fast Cursed-Energy-imbued rock shard thrown along the caster's aim ray. */
  public throwCursedPebble(origin: THREE.Vector3, aimDir: THREE.Vector3): CursedPebble {
    while (this.pebbles.length >= BW.maxPebbles) {
      this.pebbles.shift();
    }
    const dir = aimDir.clone().normalize();
    const pebble: CursedPebble = {
      id: `pebble_${this.nextPebbleSeq++}`,
      pos: origin.clone().addScaledVector(dir, 2.4),
      vel: dir.multiplyScalar(BW.pebbleSpeed),
      age: 0,
      maxAge: BW.pebbleLifetime,
      spin: 0,
      active: true,
    };
    this.pebbles.push(pebble);
    return pebble;
  }

  /** Builds swappable candidates for active Cursed Pebbles and imbued arena rocks. */
  public buildInternalCandidates(allObstacles: readonly BoxObstacle[]): BoogieTargetCandidate[] {
    const list: BoogieTargetCandidate[] = [];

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

    for (const [obs, entry] of this.imbuedObstacles) {
      if (obs.intact === false || !allObstacles.includes(obs)) continue;
      const movablePillar = !obs.eaBedrock && obs.size.x <= 12.5 && obs.size.z <= 12.5 && obs.size.y <= 34;
      const swapPos = movablePillar
        ? obs.center.clone()
        : entry.anchorPoint.clone();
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
            entry.anchorPoint.copy(obs.center);
          } else {
            entry.anchorPoint.copy(newPos);
          }
        },
      });
    }

    return list;
  }

  /**
   * Selects the best Cursed-Energy target along `(eyePos, aimDir)`.
   * - Tight crosshair aim (`~16 deg`) can snipe specific projectiles, Fuga arrows, Funnels, Pebbles, or Rubble.
   * - Wider combat view (`dot >= 0.42`) locks reliably onto Boss or your thrown Cursed Pebble.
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

      // Precision cone (~16.5 deg, slightly wider for tiny fast projectiles/pebbles)
      const precisionCos = c.kind === 'projectile' || c.kind === 'pebble' || c.kind === 'funnel' ? 0.948 : 0.958;
      if (dot >= precisionCos) {
        const perp = Math.sqrt(Math.max(0, 1 - dot * dot)) * dist;
        // Prefer whatever sits closest to the crosshair center ray, with slight tie-break for high-value entities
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

  public step(ctx: BoogieStepContext): BoogieStepOutcome {
    const { rawDt, simDt, cooldownRate } = ctx;

    // 1. Recharge all deck charges independently
    for (const id of ['A', 'B'] as const) {
      const st = this.decks[id];
      if (st.charges < BW.maxCharges) {
        st.rechargeTimer -= simDt * cooldownRate;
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

    // 2. Step Cursed Pebbles & Imbued Obstacles
    this.stepPebbles(simDt, ctx.raycast);
    for (const [obs, entry] of this.imbuedObstacles) {
      entry.remaining -= simDt;
      if (entry.remaining <= 0 || obs.intact === false) {
        this.imbuedObstacles.delete(obs);
      }
    }

    if (!ctx.equipped || !ctx.canAct) {
      if (this.holding) this.cancelHold();
      return null;
    }

    const deck = this.decks[ctx.deckId];
    const canSpendSwap = deck.charges > 0 && ctx.hasMana && this.chainLockTimer <= 0;
    const allById = new Map<string, BoogieTargetCandidate>();
    allById.set(ctx.playerCandidate.id, ctx.playerCandidate);
    for (const c of ctx.candidates) allById.set(c.id, c);

    // 3. Begin press / hold
    if (!this.holding && (ctx.pressed || ctx.held) && (canSpendSwap || (ctx.pressed && this.feintLockTimer <= 0))) {
      // If out of charges/mana on a fresh press, still allow a tactical Feint Clap!
      if (!canSpendSwap) {
        this.feintLockTimer = BW.feintCooldown;
        const spawnedPebble = this.pebbles.length === 0;
        if (spawnedPebble) this.throwCursedPebble(ctx.eyePos, ctx.aimDir);
        return { kind: 'feint', origin: ctx.playerCandidate.pos.clone(), pebbleSpawned: spawnedPebble };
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
      // If Anchor A is NOT the player and the player aims straight down/back without another external target,
      // allow swapping Anchor A <-> Player OR keeping partner null (Feint Clap preview)!
      if (!partner && anchor.id !== ctx.playerCandidate.id && ctx.aimDir.y < -0.55) {
        partner = ctx.playerCandidate;
      }

      this.preview.active = true;
      this.preview.anchorPos = anchor.pos.clone();
      this.preview.anchorRadius = anchor.radius;
      this.preview.anchorLabel = anchor.label;
      this.preview.targetPos = partner ? partner.pos.clone() : null;
      this.preview.targetRadius = partner ? partner.radius : 1.2;
      this.preview.targetLabel = partner ? partner.label : 'FEINT CLAP';
      this.preview.isFeintPreview = !partner;

      if (this.holdTime < BW.maxHoldDuration) {
        return null;
      }
    }

    // Still holding below threshold -> wait for release or threshold!
    if (ctx.held && this.holdTime < BW.maxHoldDuration) {
      return null;
    }

    // 4. Released (or reached maxHoldDuration): Resolve Clap!
    const wasTactical = tactical;
    const anchorId = this.lockedAnchorId;
    this.cancelHold();

    if (!canSpendSwap) {
      if (this.feintLockTimer <= 0) {
        this.feintLockTimer = BW.feintCooldown;
        return { kind: 'feint', origin: ctx.playerCandidate.pos.clone(), pebbleSpawned: false };
      }
      return null;
    }

    if (!wasTactical) {
      // QUICK TAP (< 0.16s): Player <-> Aimed Target, OR Feint Clap + Cursed Pebble Toss in open air!
      const target = this.pickAimTarget(ctx.eyePos, ctx.aimDir, ctx.candidates, ctx.playerCandidate.id, true);
      if (!target) {
        if (this.feintLockTimer > 0) return null;
        this.feintLockTimer = BW.feintCooldown;
        this.throwCursedPebble(ctx.eyePos, ctx.aimDir);
        return {
          kind: 'feint',
          origin: ctx.playerCandidate.pos.clone(),
          pebbleSpawned: true,
        };
      }
      return this.executePairSwap(deck, ctx.playerCandidate, target, false);
    }

    // TACTICAL PAIR RELEASE (>= 0.16s): Anchor A <-> Target B (or Intentional Zero-Cost Feint Clap if unpaired!)
    const anchor = (anchorId ? allById.get(anchorId) : null) ?? ctx.playerCandidate;
    let partner = this.pickAimTarget(ctx.eyePos, ctx.aimDir, ctx.candidates, anchor.id, true);
    if (!partner && anchor.id !== ctx.playerCandidate.id && ctx.aimDir.y < -0.55) {
      partner = ctx.playerCandidate;
    }

    if (!partner || partner.id === anchor.id) {
      this.feintLockTimer = BW.feintCooldown * 0.65;
      return {
        kind: 'feint',
        origin: ctx.playerCandidate.pos.clone(),
        pebbleSpawned: false,
      };
    }

    return this.executePairSwap(deck, anchor, partner, true);
  }

  private executePairSwap(
    deck: DeckBoogieState,
    entityA: BoogieTargetCandidate,
    entityB: BoogieTargetCandidate,
    tacticalPair: boolean
  ): BoogieStepOutcome {
    const posA = entityA.pos.clone();
    const posB = entityB.pos.clone();

    entityA.applySwap(posB, posA, entityB.kind);
    entityB.applySwap(posA, posB, entityA.kind);

    deck.charges = Math.max(0, deck.charges - 1);
    if (deck.rechargeTimer <= 0) {
      deck.rechargeTimer = BW.rechargeDuration;
    }
    this.chainLockTimer = BW.chainLock;

    return {
      kind: 'swap',
      entityA: { id: entityA.id, kind: entityA.kind, label: entityA.label, from: posA, to: posB },
      entityB: { id: entityB.id, kind: entityB.kind, label: entityB.label, from: posB, to: posA },
      tacticalPair,
    };
  }

  private stepPebbles(
    dt: number,
    raycast?: (origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number) => BoogieRaycastHit | null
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
          p.vel.multiplyScalar(0.68);
          continue;
        }
      }
      p.pos.add(stepVec);
      if (p.pos.y < BW.pebbleRadius + 0.15) {
        p.pos.y = BW.pebbleRadius + 0.15;
        if (p.vel.y < 0) p.vel.y = -p.vel.y * 0.48;
        p.vel.x *= 0.78;
        p.vel.z *= 0.78;
      }
    }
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
    };
  }
}
