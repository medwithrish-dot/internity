# Question inventory v1

The built-in bank has 35 calculation templates and 47 fixed prompts. Twelve numerical parameter sets give 467 distinct prompt strings. A draw uses one variant per template, so an unfiltered bank contains 82 exercises. Masking numbers leaves 82 strings, a redundancy rate of 385/467 or 82.4%. Exact identical prompt strings across these 467 are zero. This is a simple proxy for similarity, not a semantic audit. Three passages support nine questions. Hard-coded exercises and generators await subject review. No launch quota is certified.

| Category | Easy | Medium | Hard | Expert | Including variants | Brief target |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Numerical | 4 | 12 | 6 | 0 | 231 | 240 |
| Quant | 1 | 6 | 7 | 3 | 171 | 240 |
| Verbal | 0 | 9 | 0 | 0 | 9 | 120 |
| Critical | 0 | 5 | 2 | 0 | 7 | 120 |
| Abstract | 6 | 0 | 0 | 0 | 6 | 180 |
| Deductive | 1 | 4 | 1 | 0 | 28 | 100 |
| Situational | 3 | 5 | 0 | 0 | 8 | 120 |
| Technical knowledge | 2 | 5 | 0 | 0 | 7 | 80 |

The four level columns count base exercises. Easy means direct application or a single pattern. Medium combines conditions or transformations. Hard uses multi-stage reasoning, conditioning or discounting. Expert requires recurrences, continuous densities or stopping-time analysis. Pilot these assignments before use. Technical knowledge in the practice bank is separate from eight spoken technical prompts. Interviews also have 60 behavioural, five motivation, five strengths and three case prompts.

## Examples and validation

- For two different ordered digits from 1 to 8, reverse every pair to match a rise with a fall. With no ties the probability is one half.
- Three dice have 216 equally likely outcomes. Two sixes occur in 3 × 5 outcomes and three sixes in one. The chance that the largest two are six is 16/216 or 2/27.
- For a £100 cost and £140 received after two years, solve 100 = 140/(1+r)² to get 18.32% annually.

Run npm test for uniqueness, invariants, seeded generation, selected numerical fixtures and brute-force checks. The generator sweep of 300 seeds revisits the twelve parameter sets. It does not prove every key. The bank needs at least another 1,118 distinct base exercises if all existing ones pass review. Expand original passages, diagrams, evidence-specific judgement rubrics and technical cases first. No independent work-style reflection bank is included.
