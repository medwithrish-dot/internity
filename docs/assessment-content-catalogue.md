# Question inventory v3

The built-in bank contains 520 base exercises. There are 382 fixed questions and 138 calculation templates with 12 data sets each, giving 2,038 prompt strings. The library shows one version of each calculation. Random sets vary the inputs and prioritise unseen exercises, then exercises absent for longer in the latest 100 sessions. Some exercises share passages or methods. String counts do not measure originality of the underlying methods. Thirty-three passages support 99 verbal questions. Automatic draws prefer different passages within a set. Difficulty is assigned separately from each claim’s verdict.

| Category | Easy | Medium | Hard | Expert | Base | Including variants | Brief target |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Numerical | 15 | 43 | 35 | 0 | 93 | 731 | 240 |
| Quant | 3 | 20 | 25 | 11 | 59 | 609 | 240 |
| Verbal | 24 | 54 | 21 | 0 | 99 | 99 | 120 |
| Critical | 0 | 11 | 45 | 0 | 56 | 56 | 120 |
| Abstract | 10 | 14 | 20 | 0 | 44 | 44 | 180 |
| Deductive | 1 | 24 | 31 | 0 | 56 | 188 | 100 |
| Situational | 0 | 21 | 19 | 0 | 40 | 40 | 120 |
| Technical knowledge | 4 | 52 | 17 | 0 | 73 | 271 | 80 |

Focus mocks use submitted attempts. Rank eligible category and skill pairs by misses divided by attempts plus two, using the added two to dampen small samples. Reserve up to half the set, rounded up, for up to three skills with errors. Use normal pathway mixing for the remaining places. This is a study aid. It has no validated predictive score.

The four level columns count base exercises. Easy means direct application or a single pattern. Medium combines conditions or transformations. Hard uses multi-stage reasoning, conditioning or discounting. Expert requires recurrences, continuous densities or stopping-time analysis. Pilot these assignments before use. Technical knowledge in the practice bank is separate from 32 spoken technical prompts. Interviews also have 60 behavioural, five motivation, five strengths and three case prompts. This gives 105 prompts across five types. Eight role packs select from the same bank.

The coding section is separate from the assessment inventory. It includes eight Python lessons, 10 free walkthroughs, 45 challenges with runnable tests and four hackathon briefs. The first two challenges in each of the four tracks are free. Premium unlocks the remaining 37 challenges.

## Examples and validation

- For two different ordered digits from 1 to 8, reverse every pair to match a rise with a fall. With no ties the probability is one half.
- Three dice have 216 equally likely outcomes. Two sixes occur in 3 × 5 outcomes and three sixes in one. The chance that the largest two are six is 16/216 or 2/27.
- For a £100 cost and £140 received after two years, solve 100 = 140/(1+r)² to get 18.32% annually.

Run npm test for uniqueness, invariants, seeded generation, selected numerical fixtures and brute-force checks. The generator sweep of 300 seeds revisits the twelve parameter sets. It does not prove every key. The bank needs at least another 680 distinct base exercises if all existing ones pass review. Expand original passages, diagrams, evidence-specific judgement rubrics and technical cases first. No independent work-style reflection bank is included.
