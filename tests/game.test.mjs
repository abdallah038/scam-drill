import test from 'node:test';
import assert from 'node:assert/strict';
import { scenarios } from '../scenarios.js';
import { buildRun, finalScore, rankForScore, scoreRound, shareBand, validateScenarios } from '../game.js';

test('scenario pack is complete and internally consistent', () => {
  assert.deepEqual(validateScenarios(scenarios), []);
  assert.equal(scenarios.length, 8);
  assert.equal(scenarios.filter((scenario) => !scenario.scam).length, 2);
});

test('a fully correct round scores 100', () => {
  const scenario = scenarios[0];
  const result = scoreRound(scenario, {
    verdict: scenario.scam ? 'stop' : 'safe',
    evidence: scenario.evidence.map((item) => item.id),
    actionId: scenario.actions.find((action) => action.safe).id,
  });
  assert.equal(result.total, 100);
  assert.equal(result.verdictPoints, 40);
  assert.equal(result.evidencePoints, 30);
  assert.equal(result.actionPoints, 30);
});

test('wrong answers and false evidence cannot produce points', () => {
  const scenario = scenarios[0];
  const wrongAction = scenario.actions.find((action) => !action.safe);
  const result = scoreRound(scenario, {
    verdict: scenario.scam ? 'safe' : 'stop',
    evidence: ['not-real-evidence'],
    actionId: wrongAction.id,
  });
  assert.equal(result.total, 0);
  assert.equal(result.evidencePoints, 0);
});

test('evidence score is capped and duplicate selections are ignored', () => {
  const scenario = scenarios[0];
  const ids = scenario.evidence.map((item) => item.id);
  const result = scoreRound(scenario, {
    verdict: scenario.scam ? 'stop' : 'safe',
    evidence: [...ids, ...ids],
    actionId: scenario.actions.find((action) => action.safe).id,
  });
  assert.equal(result.evidencePoints, 30);
  assert.equal(result.total, 100);
});

test('final score is the rounded mean of completed rounds', () => {
  assert.equal(finalScore([100, 50, 75]), 75);
  assert.equal(finalScore([]), 0);
});

test('run builder is deterministic and returns every scenario once', () => {
  const first = buildRun(scenarios, 42);
  const second = buildRun(scenarios, 42);
  assert.deepEqual(first.map((scenario) => scenario.id), second.map((scenario) => scenario.id));
  assert.equal(new Set(first.map((scenario) => scenario.id)).size, scenarios.length);
});

test('rank and share band cover the full score range', () => {
  assert.equal(rankForScore(0).id, 'observer');
  assert.equal(rankForScore(100).id, 'guardian');
  assert.equal(shareBand(0), 0);
  assert.equal(shareBand(20), 0);
  assert.equal(shareBand(21), 1);
  assert.equal(shareBand(81), 4);
  assert.equal(shareBand(100), 4);
});
