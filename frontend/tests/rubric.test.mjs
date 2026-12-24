import assert from 'node:assert/strict';
import test from 'node:test';

import { EVALUATION_RUBRIC, weightedRubricScore } from '../assets/rubric.mjs';

test('computes the screenshot rubric score and rounds it to 8.2', () => {
  const result = weightedRubricScore({
    both_papers: 9,
    relevant_passages: 8.5,
    comparison_dimensions: 9,
    missing_evidence: 8,
    claims_citations: 7.5,
    winner_rubric: 6,
  });

  assert.equal(result.score, 8.225);
  assert.equal(result.score.toFixed(1), '8.2');
  assert.equal(result.rated, 6);
  assert.equal(result.weight, 100);
  assert.equal(EVALUATION_RUBRIC.reduce((sum, item) => sum + item.weight, 0), 100);
});

test('marks partial ratings without counting unrated criteria', () => {
  const result = weightedRubricScore({ both_papers: 9, relevant_passages: null });
  assert.equal(result.score, 9);
  assert.equal(result.rated, 1);
  assert.equal(result.weight, 25);
});
