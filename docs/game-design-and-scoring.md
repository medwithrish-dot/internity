# Practice arcade

## The ten-game circuit

The shelf has 19 cards. Four new circuit games share names with their original drills. Use **Original drill & account reports** on those four instruction screens to reopen the earlier version. Saved reports and retries still use their original rules.

Use **1** for the left option and **0** for the right option in two-choice trials. Tap the controls on a phone. Escape pauses the circuit and hiding the tab freezes its clock.

| Game | What to do | How marks work |
| --- | --- | --- |
| Signal Dock | Respond to the centre of five slots within 1 second. Wait when every other slot is empty. | Each outer slot is independently left, right or blank, so a hold occurs with probability 1/81. A correct hold earns 100. |
| Dispatch Filter | Accept striped triangles within 1.5 seconds. Pass on all other shapes. | Bubble fills occur with probability 1/5. The speed scale applies to both choices. |
| Harbour Dispatcher | At the top, judge whether the number of sides is odd or even. At the bottom, judge regularity. | The speed scale applies within 3 seconds. |
| Beacon Trail | Repeat 5–16 numbered flashes in order. | Memory score, with 16 as the maximum span. |
| Bloom Map | Recall flower positions in any order. | Memory score, up to 25 flowers. The board grows at 13 and 19 flowers. |
| Night Watch | Identify the one torch that turned. | Memory score, up to 25 torches. |
| Daybreak | Learn eight symbol pairs over 72 observations, then rate confidence in five more predictions. | The first 16 teach the odds. Later marks weight decisions by the difference in outcome probabilities. Even odds carry no weight. Confidence is reported separately. |
| Air Reserve | Pump or bank on ten balloons. | Compare the expected points of the two actions, including future choices. Banked points are separate. |
| River Call | Call or fold on ten open poker hands. | Compare the cost of calling with the expected return over all 44 possible last cards. Ties split the pot. |
| Pin Point | Time two stops for each of six locks. | Up to 70 points for progress and 30 for accuracy, within 18 attempts. |

The speed games average all rounds. A correct answer from 100 to 220 ms earns 100, then the mark falls linearly towards 40 at the deadline. Errors, false starts, times below 100 ms and late answers earn zero. In the memory games, success adds one item, the first error removes one and the second ends the run. The score is 90 times the square root of the best cleared span divided by the maximum span, plus 10 times the fraction of successful rounds. Clearing the final level earns 100.

The profile stores the latest points per game in this browser. Its default percentiles are illustrative estimates. Imported reference groups replace the curve for supplied games. The rank counts scores below yours and half of ties. The 99th percentile gives 99. Reaching 100 requires at least the 99.99th percentile and, for imported data, at least 10,000 comparable observations. Unplayed skills are blank. These practice marks have no validated employer norms.

## Labs and verification

The reasoning lab has five questions apiece for budgets, patterns and evidence. Trading and quant has twelve questions each for maths, sequences and market judgement. The banking section has three five-question sets. Interview checks are self-rated, and typed notes clear between questions. These labs have their own marks and do not change the ten-axis profile.

With the local preview on port 3210, run `node tests/arcade-links.mjs`. For gameplay, run the following in PowerShell.

```powershell
foreach ($suite in 'timed-circuit','memory-circuit','learning-circuit','decisions-circuit','labs-browser','banking-browser') {
  node "tests/$suite.mjs"
  if ($LASTEXITCODE -ne 0) { throw "$suite failed" }
}
```

## Original account-scored drills

All 13 games offer free practice with 3, 6 or 12 rounds per set. Each set uses a new seed. Students can retry the same mistakes after reading the explanations. In relaxed practice, the response window stays open and each memory cue lasts 1,050 ms. In timed practice and scored games, memory cues last 650 ms and the response clock starts after the last cue. Practice can be paused. A tab switch interrupts a scored round and excludes it from results.

Use the on-screen buttons or matching number keys. The arrow keys also work when there are two choices. Dispatch Filter has an explicit Pass button in relaxed practice. In timed rounds, let non-targets expire. In Signal Dock, pressing before the arrow appears is a false start in timed rounds. Other games ignore early input during the lead-in or memory preview.

Students can start scored games directly. The first three games have free scores and the remaining ten require Premium outside local preview. A completed game has a private report. A report can reopen its incorrect rounds in relaxed practice without changing the original score. A server lookup checks ownership. The stored game version preserves the original sequences and scoring of older reports. Leaving an unfinished scored game produces no score.

| Activity | Rounds | Window in ms | Task and condition |
| --- | ---: | ---: | --- |
| Signal Dock | 40 | 2000 | Match an arrow after 700–2200 ms jitter |
| Dispatch Filter | 60 | 1450 | Accept striped triangles. Three go and two hold per five |
| Harbour Dispatcher | 40 | 3300 | Shape or parity by cue. First, switch, repeat |
| Route Composer | 12 | 15000 | Apply one permutation to four labels |
| Beacon Trail | 12 | 7000 | Recognise a forward numbered spatial trail |
| Cargo Equilibrium | 12 | 18000 | Solve two weight equations |
| Priority Grid | 12 | 11000 | Test both orders against inclusive deadlines. Either or neither can be feasible |
| Detail Scanner | 32 | 3400 | Compare two six-digit labels |
| Orbit Control | 32 | 2200 | Select the central arrow among distractors |
| Phase Relay | 36 | 2500 | Direct and reversed arrow mapping |
| Code Echo | 12 | 8000 | Recognise the reversed digit stream |
| Update Queue | 16 | 5300 | Select penultimate token |
| Effort Sprint | 24 | 3900 | Check products |

The batched event fields are index, action (zero-based choice, −1 timeout, −2 premature), elapsed ms from a monotonic clock, device and focus-loss flag. The server validates order, duration bounds and event counts, reconstructs stimuli and expected actions, and computes condition-level counts. Invalid focus trials are excluded. Early presses and responses below 100 ms cannot score. An omission is a miss unless withholding was required. A hold error is a false accept. Median and interquartile spread require at least twelve valid correct active responses. Personal comparisons use the same game, version and input labels, excluding interrupted runs. Input and timing are browser observations. No proctoring or validated norms.

Memory drills use recognition. The browser generates the board from the server seed and reports input events. Timing and correctness are intended for personal practice. There is no device calibration. See the QA report for test coverage.
