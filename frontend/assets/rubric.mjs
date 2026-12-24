export const EVALUATION_RUBRIC = Object.freeze([
  { key: 'both_papers', label: 'Evidence from both papers', weight: 25 },
  { key: 'relevant_passages', label: 'Relevant passages', weight: 20 },
  { key: 'comparison_dimensions', label: 'Comparison dimensions', weight: 15 },
  { key: 'missing_evidence', label: 'Missing evidence handling', weight: 15 },
  { key: 'claims_citations', label: 'Claims and citations', weight: 15 },
  { key: 'winner_rubric', label: 'Winner rubric', weight: 10 },
]);

export function weightedRubricScore(scores = {}) {
  const rated = EVALUATION_RUBRIC.filter(item => Number.isFinite(scores[item.key]) && scores[item.key] >= 0 && scores[item.key] <= 10);
  const weight = rated.reduce((sum, item) => sum + item.weight, 0);
  const weighted = rated.reduce((sum, item) => sum + scores[item.key] * item.weight, 0);
  return { score: weight ? weighted / weight : null, rated: rated.length, weight };
}
