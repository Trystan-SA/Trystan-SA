// Simulation behind the production line in the home hero (FactoryFlow.svelte).
// No DOM and no copy in here: it moves tickets along the line; the component
// draws them and picks the words.
//
// The line exists in two layouts that share the same simulation: horizontal
// (tickets go left to right) and vertical, for narrow screens (top to bottom).
// `layout(vertical)` gives the geometry of one, in stage pixels; the
// simulation and the component both read it.

const SOURCE_KEYS = ['you', 'backlog', 'meeting', 'support', 'sentry'];
const GATE_H = 96;

/**
 * Geometry of the horizontal line, on a 1152 x 422 px stage: sources on the
 * left, people above the stations, steps under them, return lane at the bottom.
 */
function horizontal() {
  const rail = 210;
  const xs = [296, 472, 664, 856, 1032];
  const ws = [128, 128, 160, 128, 128];
  const stations = xs.map((x, i) => ({ x, y: rail, w: ws[i] }));
  const sourceW = 182;
  const entry = { x: xs[0] - ws[0] / 2, y: rail };
  const exit = { x: 1134, y: rail };
  const sourceY = { you: 129, backlog: 167, meeting: 205, support: 243, sentry: 281 };
  const home = sourceW - 44;
  return {
    vertical: false,
    stage: { w: 1152, h: 422 },
    chip: { w: 88, h: 26 },
    sourceW, sourceY, stations, entry, exit, home,
    authorTop: 66,
    wire: { left: xs[0], top: rail - 1, width: exit.x - 18 - xs[0], height: 2 },
    /** Where a ticket stands in front of the person of a station. */
    human: (i) => ({ x: xs[i], y: 130 }),
    humanBadge: (i) => ({ left: xs[i] - 65, top: 65 }),
    /** The return lane, level with a station. */
    lane: (i) => ({ x: xs[i], y: 390 }),
    // Steps show under their station, except the staging action, above it.
    checks: (i) => (i === 4 ? { left: 908, top: 132 } : { left: xs[i] - 48, top: 268 }),
    note: (x, y) => ({ left: x + 54, top: y - 8 }),
    sourceCurve: (key) => {
      const y = sourceY[key];
      const mid = (sourceW + entry.x) / 2;
      return [[sourceW, y], [mid, y], [mid, rail], [entry.x, rail]];
    },
    // Back to the backlog, in an arc under the entries.
    rejectCurve: () => [[xs[0], rail], [xs[0], rail + 130], [entry.x, sourceY.backlog], [home, sourceY.backlog]]
  };
}

/**
 * Geometry of the vertical line, on a 392 x 930 px stage: sources at the top
 * left, stations down a rail, people and steps on their left, return lane on
 * the right.
 */
function vertical() {
  const rail = 246;
  const w = 112;
  const stations = [320, 446, 572, 698, 824].map((y) => ({ x: rail, y, w }));
  const sourceW = 182;
  const entry = { x: rail, y: stations[0].y - GATE_H / 2 };
  const exit = { x: rail, y: 908 };
  const sourceY = { you: 77, backlog: 115, meeting: 153, support: 191, sentry: 229 };
  const chip = { w: 80, h: 26 };
  const home = sourceW - chip.w / 2;
  const laneX = 350;
  const noteW = 88;
  return {
    vertical: true,
    stage: { w: 392, h: 930 },
    chip,
    sourceW, sourceY, stations, entry, exit, home,
    authorTop: 8,
    wire: { left: rail - 1, top: stations[0].y, width: 2, height: exit.y - 18 - stations[0].y },
    human: (i) => ({ x: 142, y: stations[i].y + 22 }),
    humanBadge: (i) => ({ left: 52, top: stations[i].y - GATE_H / 2 + 2 }),
    lane: (i) => ({ x: laneX, y: stations[i].y }),
    checks: (i) => ({ left: 8, top: stations[i].y - GATE_H / 2 }),
    // The reason hangs under the ticket, kept inside the stage.
    note: (x, y) => ({ left: Math.max(0, Math.min(392 - noteW, x - noteW / 2)), top: y + 19 }),
    sourceCurve: (key) => {
      const y = sourceY[key];
      return [[sourceW, y], [rail, y], [rail, y + 12], [entry.x, entry.y]];
    },
    // Back to the backlog, swinging out to the right of the line.
    rejectCurve: () => [[rail, stations[0].y], [rail + 120, stations[0].y], [rail + 70, sourceY.backlog], [home, sourceY.backlog]]
  };
}

const LAYOUTS = [horizontal(), vertical()];
/** The geometry of the line: horizontal, or vertical for narrow screens. */
export const layout = (isVertical) => LAYOUTS[isVertical ? 1 : 0];
export { SOURCE_KEYS, GATE_H };

// Each spot holds one ticket at a time (see `need`).
const DWELL = [1500, 1700, 2100, 1800, 1500];
const SPEED = 0.24; // px per ms
const SPAWN = 4200;
const LOAD = 1100;
const CHIPS = 6;
/** How many tickets are on the line at once. */
const MAX_ACTIVE = 3;
/** A spot is handed over once the ticket leaving it is this far away, past its width. */
const CLEARANCE = 14;
/**
 * The steps an agent station runs on a ticket, by station index: when each
 * starts and finishes, as a share of the stop. A step shows while it runs and
 * a moment after, so at most four are on screen at once under a station.
 *   0, ticket review: product need, specs, acceptance criteria
 *   2, review: lint, tests, CI, code quality, then three AI reviews in parallel
 *   3, AI QA: UI, mobile UI, UX, user journey
 *   4, staging: the action a support ticket ends with, notifying the user
 */
export const CHECKS = {
  0: [[0, 0.4], [0.12, 0.68], [0.25, 0.92]],
  2: [[0, 0.3], [0.05, 0.7], [0.1, 0.5], [0.15, 0.42], [0.55, 0.72], [0.55, 0.84], [0.55, 0.96]],
  3: [[0, 0.4], [0.08, 0.56], [0.16, 0.74], [0.26, 0.92]],
  4: [[0.1, 0.6]]
};
const CHECK_LINGER = 0.1;
/** Stations whose steps stay up, done, until the ticket leaves. */
const CHECKS_STAY = [4];
const ACCEPTANCE_CHECK = 2;
const CI_CHECK = 2;
// The three AI reviews (Fable, Astra, Carbon) run side by side and can disagree.
const REVIEW_FABLE = 4;
const REVIEW_ASTRA = 5;
const REVIEW_CARBON = 6;
const UX_CHECK = 2;
const JOURNEY_CHECK = 3;

// Feedback loops: a station sends the ticket back upstream.
// The CI fails: the ticket goes back to dev, then through review again.
const CI_TO_DEV = { key: 'ciDev', from: 2, to: 1, check: CI_CHECK };
// So does a ticket an AI review turns down: review never drops a ticket. Some
// reviewers flag it and the others let it through.
const REVIEW_TO_DEV = { key: 'reviewDev', from: 2, to: 1, check: [REVIEW_FABLE, REVIEW_CARBON] };
const REVIEW_TO_DEV_ASTRA = { key: 'reviewDev', from: 2, to: 1, check: [REVIEW_ASTRA] };
const QA_TO_DEV = { key: 'qaDev', from: 3, to: 1, check: JOURNEY_CHECK };
const QA_TO_PRODUCT = { key: 'qaProduct', from: 3, to: 0, check: UX_CHECK };

/**
 * The tickets that play in turn: where each comes from and what happens to
 * it. `ask` names a station index; `reject` is the ticket review turning
 * the ticket down, which sends it back to the backlog.
 */
const TICKETS = [
  { source: 'sentry', loop: CI_TO_DEV },
  { source: 'you', ask: 0 },
  { source: 'meeting', ask: 4 },
  { source: 'support', reject: true },
  { source: 'backlog', ask: 1 },
  { source: 'you', loop: QA_TO_DEV },
  { source: 'sentry', loop: REVIEW_TO_DEV },
  { source: 'meeting', loop: QA_TO_PRODUCT, ask: 0, askOnReturn: true },
  { source: 'support' },
  { source: 'backlog', loop: REVIEW_TO_DEV_ASTRA }
];

const step = (x, y, state, dwell, extra) => ({ x, y, state, dwell: dwell || 0, ...extra });

/**
 * The path of one ticket: where to go, in what state, for how long.
 *
 * Tickets never overlap because every place one can stand is a spot that
 * holds a single ticket: the junction `J`, the station cells `c0..c4`, the
 * spot in front of a person `h0..h4`, the way down `e0..e4`, the return lane
 * `ret` and the exit `X`. A step lists the spots it `need`s, and the ticket
 * waits where it is until they are all free; it `release`s the ones it leaves.
 */
function route(ticket, L) {
  const sy = L.sourceY[ticket.source];
  // A ticket shows up on its source and waits there, holding the way in (`J`),
  // until the first station is free; then it follows the dotted curve.
  const steps = [
    step(L.home, sy, 'run', 250, { opacity: 1 }),
    step(L.sourceW, sy, 'run', 0, { need: ['c0'] }),
    step(L.entry.x, L.entry.y, 'run', 0, { curve: L.sourceCurve(ticket.source) })
  ];
  const { loop } = ticket;
  let looped = false;
  let leave = ['J'];
  let carry = {};

  for (let i = 0; i < L.stations.length; i++) {
    const { x, y } = L.stations[i];
    const rest = i === 4 ? 'ok' : 'run';
    const back = looped && loop.to === i;
    const trigger = loop && !looped && loop.from === i;
    // Every agent station shows its progress under the ticket. It stops short
    // when the station turns the ticket down, and the step that failed goes red.
    const rejected = ticket.reject && i === 0;
    const fails = trigger || rejected;
    const dwell = trigger ? 2100 : DWELL[i];
    const full = L.chip.w - 24;
    const bar = i === 4 ? { bar: 0 } : { bar: fails ? full - 8 : full, barMs: dwell - 200 };
    if (CHECKS[i] && (i !== 4 || ticket.source === 'support')) {
      Object.assign(bar, { checks: trigger ? loop.check : fails ? ACCEPTANCE_CHECK : -1, station: i });
    }

    // Into the station cell: from the previous cell or from a person. A
    // ticket coming up from the return lane frees that lane as soon as it is in.
    if (back) {
      steps.push(
        step(x, y, rest, 0, { need: [`c${i}`, `e${i}`], release: leave, note: false }),
        step(x, y, rest, dwell, { release: ['ret', `e${i}`], work: i, ...bar })
      );
    } else {
      // A ticket about to be turned down keeps the way in: it leaves by it.
      steps.push(step(x, y, rest, dwell, { need: [`c${i}`], release: rejected ? [] : leave, work: i, ...bar, ...carry }));
    }
    leave = [`c${i}`];
    carry = {};

    if (trigger) {
      // Feedback loop: out to the return lane, back upstream, in again.
      looped = true;
      const out = L.lane(i);
      const to = L.lane(loop.to);
      steps.push(
        step(x, y, 'fail', 600, { bar: 0, clear: i }),
        step(out.x, out.y, 'fail', 0, { need: ['ret', `e${i}`], release: leave, note: loop.key }),
        step(to.x, to.y, 'fail', 0, { release: [`e${i}`] })
      );
      leave = [];
      i = loop.to - 1;
      continue;
    }
    if (rejected) {
      // Too vague to build: back to the backlog.
      const by = L.sourceY.backlog;
      steps.push(
        step(x, y, 'fail', 450, { clear: i }),
        step(L.home, by, 'fail', 0, { note: 'backlog', len: 330, curve: L.rejectCurve() }),
        // Stays until it has faded, so the backlog cannot let a ticket out over it.
        step(L.home, by, 'fail', 650, { opacity: 0, note: false, returned: 'backlog' })
      );
      return steps;
    }
    if (ticket.ask === i && (!ticket.askOnReturn || back)) {
      const h = L.human(i);
      // In the vertical layout the person stands where the steps of the station
      // show, so the ticket keeps its station until the person has answered.
      const keep = L.vertical;
      steps.push(
        step(x, y, 'ask', 250, keep ? { clear: i } : {}),
        step(h.x, h.y, 'ask', 500, { need: [`h${i}`], release: keep ? [] : leave, human: 'arrive', at: i }),
        step(h.x, h.y, 'ask', 2000, { human: 'think', at: i }),
        step(h.x, h.y, rest, 450, { human: 'done', at: i })
      );
      // The person sends the ticket straight on to the next station.
      leave = keep ? [...leave, `h${i}`] : [`h${i}`];
      carry = { human: 'leave', at: i };
    }
  }
  steps.push(
    step(L.exit.x, L.exit.y, 'ok', 250, { need: ['X'], release: leave, merged: true, ...carry }),
    step(L.exit.x, L.exit.y, 'ok', 400, { opacity: 0 })
  );
  return steps;
}

// Ease only where a chip actually stops, so it glides through corners.
function ease(p, easeIn, easeOut) {
  if (easeIn && easeOut) return p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
  if (easeIn) return p * p * (2 - p) * 0.5 + p * 0.5;
  if (easeOut) return 1 - (1 - p) * (1 - p) * (1 + p) * 0.5 - (1 - p) * 0.5;
  return p;
}

export function createFactory(L = layout(false)) {
  const clearance = L.chip.w + CLEARANCE;
  const f = {
    merged: 0,
    /** Chips are a fixed pool, recycled, so none jumps when another ends. */
    chips: Array.from({ length: CHIPS }, () => ({
      active: false, x: 0, y: 0, state: 'run', opacity: 0, opTarget: 0,
      bar: 0, barTarget: 0, barRate: 0, steps: [], held: [], ticket: null
    })),
    sources: Object.fromEntries(SOURCE_KEYS.map((key) => [key, { load: 0, pulse: 0, rot: 0 }])),
    humans: L.stations.map(() => ({ target: 0, a: 0, mode: 'away', rot: 0 })),
    /** Whether the agent of each station is working on a ticket right now. */
    working: L.stations.map(() => false),
    /** The product team member writing the ticket that comes next. */
    author: { a: 0, hold: 0, writing: false, rot: 0 },
    /** The ticket on its way back, if any, and why (a key of the copy). */
    note: { a: 0, target: 0, key: '', chip: null },
    /** The steps running on the ticket at each agent station, by station index. */
    checks: Object.fromEntries(
      Object.entries(CHECKS).map(([i, spans]) => [i, spans.map(() => ({ state: 'run', a: 0, show: false, slot: 0 }))])
    )
  };
  const busy = new Set();
  // Spots being left: freed once their ticket is clear of them.
  let leaving = [];
  let cursor = 0;
  const waiting = [];
  let upNext = null;
  let clock = 0;

  // Tickets enter in order. One ticket at a time takes the return lane, so a
  // ticket with a feedback loop waits its turn while another is on the line,
  // and goes first once the lane is free.
  function choose() {
    const looping = f.chips.some((c) => c.active && c.ticket.loop);
    if (!looping && waiting.length) return waiting.shift();
    for (;;) {
      const ticket = TICKETS[cursor++ % TICKETS.length];
      if (!ticket.loop || !looping) return ticket;
      if (!waiting.includes(ticket)) waiting.push(ticket);
    }
  }

  function hideChecks(station) {
    for (const check of f.checks[station] ?? []) check.show = false;
  }

  // Start a chip on its next step. False if a spot it needs is taken.
  function begin(chip) {
    const next = chip.steps[0];
    if (!next) {
      for (const key of chip.held) busy.delete(key);
      chip.held = [];
      chip.active = false;
      return true;
    }
    if (next.need?.some((key) => busy.has(key) && !chip.held.includes(key))) return false;
    chip.steps.shift();
    for (const key of next.release ?? []) leaving.push({ key, chip, x: chip.x, y: chip.y });
    chip.held = chip.held.filter((key) => !next.release?.includes(key));
    for (const key of next.release ?? []) hideChecks(key.slice(1));
    for (const key of next.need ?? []) {
      busy.add(key);
      if (!chip.held.includes(key)) chip.held.push(key);
    }

    const dist = next.len ?? Math.hypot(next.x - chip.x, next.y - chip.y);
    Object.assign(chip, {
      fromX: chip.x, fromY: chip.y, step: next, state: next.state, t: 0,
      dur: dist / SPEED, easeIn: chip.stopped, easeOut: next.dwell > 0, phase: 'move'
    });
    if (next.opacity !== undefined) chip.opTarget = next.opacity;
    if (next.bar !== undefined) {
      chip.barTarget = next.bar;
      chip.barRate = next.barMs ? next.bar / next.barMs : 0;
      chip.bar = 0;
    }
    if (next.note !== undefined) {
      f.note.target = next.note ? 1 : 0;
      if (next.note) Object.assign(f.note, { key: next.note, chip });
    }
    if (next.returned) f.sources[next.returned].pulse = 1;
    if (next.human) {
      const h = f.humans[next.at];
      if (next.human === 'arrive') Object.assign(h, { target: 1, mode: 'in' });
      else if (next.human === 'leave') h.target = 0;
      else h.mode = next.human;
    }
    return true;
  }

  f.advance = (dt) => {
    const k = (ms) => Math.min(1, dt / ms);
    clock += dt;

    // The source of the next ticket loads, then lets it out once the
    // junction is clear.
    const left = SPAWN - clock;
    if (left <= LOAD) {
      upNext ??= choose();
      f.sources[upNext.source].load = Math.min(1, 1 - left / LOAD);
    }
    const active = f.chips.filter((c) => c.active).length;
    if (left <= 0 && !busy.has('J') && active < MAX_ACTIVE) {
      const free = f.chips.find((c) => !c.active && c.opacity < 0.05);
      if (free) {
        const src = f.sources[upNext.source];
        busy.add('J');
        Object.assign(free, {
          active: true, x: L.home, y: L.sourceY[upNext.source], opacity: 0, opTarget: 0,
          bar: 0, barTarget: 0, barRate: 0, stopped: true, held: ['J'],
          ticket: upNext
        });
        free.steps = route(upNext, L);
        begin(free);
        src.load = 0;
        src.pulse = 1;
        if (upNext.source === 'you') f.author.hold = 900;
        upNext = null;
        clock = 0;
      }
    }
    for (const s of Object.values(f.sources)) {
      s.pulse = Math.max(0, s.pulse - dt / 650);
      if (s.load > 0) s.rot = (s.rot + dt * 0.5) % 360;
    }

    f.working.fill(false);
    for (const chip of f.chips) {
      chip.opacity += (chip.opTarget - chip.opacity) * k(140);
      if (!chip.active) continue;
      if (chip.phase === 'move') {
        chip.t += dt;
        const p = chip.dur > 0 ? Math.min(1, chip.t / chip.dur) : 1;
        const e = ease(p, chip.easeIn, chip.easeOut);
        if (chip.step.curve) {
          const [a, b, c, d] = chip.step.curve;
          const u = 1 - e;
          const at = (n) => u * u * u * a[n] + 3 * u * u * e * b[n] + 3 * u * e * e * c[n] + e * e * e * d[n];
          chip.x = at(0);
          chip.y = at(1);
        } else {
          chip.x = chip.fromX + (chip.step.x - chip.fromX) * e;
          chip.y = chip.fromY + (chip.step.y - chip.fromY) * e;
        }
        if (p >= 1) {
          chip.phase = 'dwell';
          chip.left = chip.step.dwell;
          chip.waited = false;
          if (chip.step.merged) f.merged += 1;
        }
      }
      if (chip.phase === 'dwell') {
        if (chip.step.work !== undefined && chip.left > 0) f.working[chip.step.work] = true;
        if (chip.bar < chip.barTarget) chip.bar = Math.min(chip.barTarget, chip.bar + chip.barRate * dt);
        // The steps are gone before a ticket crosses the place they show in.
        if (chip.step.clear !== undefined && chip.left < 330) hideChecks(chip.step.clear);
        if (chip.step.checks !== undefined && chip.step.dwell > 0) {
          const done = 1 - Math.max(0, chip.left) / chip.step.dwell;
          const group = f.checks[chip.step.station];
          CHECKS[chip.step.station].forEach(([start, end], c) => {
            const failed = [].concat(chip.step.checks).includes(c) && done >= end;
            group[c].state = done < end ? 'run' : failed ? 'fail' : 'ok';
            // A failed step stays up until the ticket leaves the station.
            group[c].show = done >= start && (failed || done < end + CHECK_LINGER || CHECKS_STAY.includes(chip.step.station));
          });
        }
        chip.left -= dt;
        if (chip.left <= 0) {
          chip.stopped = chip.step.dwell > 0 || chip.waited;
          // Blocked: stay put and try again on the next frame.
          if (!begin(chip)) chip.waited = true;
        }
      }
    }

    // Hand over the spots whose ticket is far enough, or has arrived.
    leaving = leaving.filter((l) => {
      const clear = l.chip.phase !== 'move' || !l.chip.active || Math.hypot(l.chip.x - l.x, l.chip.y - l.y) >= clearance;
      if (clear) busy.delete(l.key);
      return !clear;
    });

    // People arrive, think, answer, leave.
    for (const h of f.humans) {
      h.a += (h.target - h.a) * k(160);
      if (h.mode === 'think') h.rot = (h.rot + dt * 0.4) % 360;
      if (h.target === 0 && h.a < 0.02) h.mode = 'away';
    }
    f.note.a += (f.note.target - f.note.a) * k(160);

    // Someone from the product team writes their ticket, then steps away.
    const author = f.author;
    author.writing = upNext?.source === 'you';
    author.hold = Math.max(0, author.hold - dt);
    author.a += ((author.writing || author.hold > 0 ? 1 : 0) - author.a) * k(160);
    if (author.writing) author.rot = (author.rot + dt * 0.4) % 360;
    // The steps on screen form a stack: when one goes, those under it move up.
    for (const group of Object.values(f.checks)) {
      let above = 0;
      for (const check of group) {
        const appearing = check.show && check.a < 0.02;
        check.a += ((check.show ? 1 : 0) - check.a) * k(check.show ? 170 : 90);
        check.slot = appearing ? above : check.slot + (above - check.slot) * k(110);
        // A step keeps its row until it has faded out.
        if (check.show || check.a > 0.1) above += 1;
      }
    }
  };

  // Start mid-run, so the first frame already shows tickets on the line.
  for (let i = 0; i < 900; i++) f.advance(16);
  return f;
}
