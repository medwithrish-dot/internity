# Practice arcade v1

The client moves from menu through tutorial, three unscored examples with feedback, ready, playing, saving and report or retry. Leave discards an incomplete block. Use buttons or matching number keys. Read the symbol, sequence or instruction, then select an option. In Dispatch Filter allow non-targets to expire. The server generates a seed and stores the configuration version. Only warm-up solutions are sent before play.

| Activity | Rounds | Window in ms | Task and condition |
| --- | ---: | ---: | --- |
| Signal Dock | 40 | 2000 | Match an arrow after 700–2200 ms jitter |
| Dispatch Filter | 60 | 1450 | Accept striped triangles. Three go and two hold per five |
| Harbour Dispatcher | 40 | 3300 | Shape or parity by cue. First, switch, repeat |
| Route Composer | 12 | 15000 | Apply one permutation to four labels |
| Beacon Trail | 12 | 7000 | Recognise a forward numbered spatial trail |
| Cargo Equilibrium | 12 | 18000 | Solve two weight equations |
| Priority Grid | 12 | 11000 | Choose the feasible order under two deadlines |
| Detail Scanner | 32 | 3400 | Compare two six-digit labels |
| Orbit Control | 32 | 2200 | Select the central arrow among distractors |
| Phase Relay | 36 | 2500 | Direct and reversed arrow mapping |
| Code Echo | 12 | 8000 | Recognise the reversed digit stream |
| Update Queue | 16 | 5300 | Select penultimate token |
| Effort Sprint | 24 | 3900 | Check products |

The batched event fields are index, action (zero-based choice, −1 timeout, −2 premature), elapsed ms from a monotonic clock, device and focus-loss flag. The server validates order, duration bounds and event counts, reconstructs stimuli and expected actions, and computes condition-level counts. Invalid focus trials are excluded. Early presses and responses below 100 ms cannot score. An omission is a miss unless withholding was required. A hold error is a false accept. Median and interquartile spread require at least twelve valid correct active responses. Personal comparisons use the same game, version and input labels, excluding interrupted runs. Input and timing are browser observations. No proctoring or validated norms.

These are short introductory presets. No adaptive blocks, validated axes, radar, device calibration or expert difficulty. Memory drills use recognition. Further work includes generating balanced interference trials, tracking serial errors, exposing switch costs, checking assistive technology and piloting reaction thresholds. Missing games are Pattern Patrol, Rule Lab, Dual Desk, Safe Route, Warehouse Stack, Energy Reserve, Signal Forecast, Precision Window and Context & Expressions. See QA for test coverage.
