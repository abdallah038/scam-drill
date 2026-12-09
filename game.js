export const RUN_LENGTH = 8;

const RANKS = [
  { id: 'observer', min: 0, band: 0, en: 'Careful Observer', ar: 'مراقب حريص' },
  { id: 'checker', min: 21, band: 1, en: 'Link Checker', ar: 'مدقّق روابط' },
  { id: 'verifier', min: 41, band: 2, en: 'Verification Pro', ar: 'محترف تحقق' },
  { id: 'shield', min: 61, band: 3, en: 'Family Shield', ar: 'درع العيلة' },
  { id: 'guardian', min: 81, band: 4, en: 'Scam Guardian', ar: 'حارس ضد النصب' },
];

export function scoreRound(scenario, answer) {
  const expectedVerdict = scenario.scam ? 'stop' : 'safe';
  const verdictPoints = answer.verdict === expectedVerdict ? 40 : 0;
  const validIds = new Set(scenario.evidence.map((item) => item.id));
  const selected = new Set(answer.evidence || []);
  let correct = 0;
  let wrong = 0;
  for (const id of selected) {
    if (validIds.has(id)) correct += 1;
    else wrong += 1;
  }
  const evidencePoints = Math.max(0, Math.min(30, correct * 15 - wrong * 5));
  const action = scenario.actions.find((item) => item.id === answer.actionId);
  const actionPoints = action?.safe ? 30 : 0;
  return {
    total: Math.min(100, verdictPoints + evidencePoints + actionPoints),
    verdictPoints,
    evidencePoints,
    actionPoints,
    correctEvidence: correct,
    wrongEvidence: wrong,
  };
}

export function finalScore(scores) {
  if (!scores.length) return 0;
  return Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
}

export function rankForScore(score) {
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0));
  return [...RANKS].reverse().find((rank) => safeScore >= rank.min) || RANKS[0];
}

export function shareBand(score) {
  return rankForScore(score).band;
}

export function buildRun(source, seed = Date.now()) {
  const random = mulberry32(Number(seed) >>> 0);
  const run = [...source];
  for (let index = run.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [run[index], run[target]] = [run[target], run[index]];
  }
  return run.slice(0, Math.min(RUN_LENGTH, run.length));
}

export function validateScenarios(source) {
  const errors = [];
  const ids = new Set();
  for (const scenario of source) {
    if (ids.has(scenario.id)) errors.push(`Duplicate scenario id: ${scenario.id}`);
    ids.add(scenario.id);
    if (!Array.isArray(scenario.evidence) || scenario.evidence.length !== 2) {
      errors.push(`${scenario.id}: exactly two evidence items are required`);
    }
    if (!Array.isArray(scenario.actions) || scenario.actions.filter((action) => action.safe).length !== 1) {
      errors.push(`${scenario.id}: exactly one safe action is required`);
    }
    const evidenceIds = new Set(scenario.evidence.map((item) => item.id));
    for (const language of ['en', 'ar']) {
      const segmentIds = new Set(scenario.body[language].filter((segment) => segment.evidence).map((segment) => segment.evidence));
      for (const id of evidenceIds) {
        if (!segmentIds.has(id)) errors.push(`${scenario.id}: ${language} is missing evidence ${id}`);
      }
      for (const id of segmentIds) {
        if (!evidenceIds.has(id)) errors.push(`${scenario.id}: ${language} has unknown evidence ${id}`);
      }
    }
  }
  return errors;
}

function mulberry32(seed) {
  return function random() {
    let value = seed += 0x6D2B79F5;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}
