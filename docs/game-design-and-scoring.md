# Practice arcade v2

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
