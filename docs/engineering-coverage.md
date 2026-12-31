# Engineering coverage review · 31 December 2026

## Employer index

Compared the public UK Trackr tables with `app/learn/sectors/index/engineering.json`. For each route, compared the unique pairs of company slug and programme link in both directions. Duplicate rows with the same pair count once. No missing or extra pairs were found.

| Programme type | Distinct employers | Employer and programme pairs |
| --- | ---: | ---: |
| [Graduate programmes](https://app.the-trackr.com/uk-engineering/graduate-programmes) | 501 | 501 |
| [Industrial placements](https://app.the-trackr.com/uk-engineering/industrial-placements) | 422 | 423 |
| [Summer internships](https://app.the-trackr.com/uk-engineering/summer-internships) | 215 | 215 |
| [Apprenticeships](https://app.the-trackr.com/uk-engineering/apprenticeships) | 98 | 98 |

There are 548 unique employers across the four tables. The comparison covers the public index at the time of review. A programme link may refer to an earlier cycle. Check an employer’s own advert for availability, deadlines and the current selection process.

## Application guides

62 employers have a separate preparation profile in `app/learn/sectors/directory.ts`. 486 have index entries only. The 11 additions below use employer guidance. The practice tasks are original exercises. Generic employer guidance and programme-specific steps are labelled separately.

- [AstraZeneca](https://careers.astrazeneca.com/engineering-graduate) · chemical
- [BMW Group](https://www.bmwgroup.jobs/gb/en/future-talent/students.html) · automotive
- [GSK](https://www.gsk.com/en-gb/careers/early-careers/application-process) · manufacturing
- [Johnson Matthey](https://matthey.com/careers/early-careers/uk-process-engineering-development-programme-pedp-) · chemical
- [Laing O'Rourke](https://careers.laingorourke.com/jobs/2027-plant-and-lifting-engineering-assistant-engineer-united-kingdom-dartford-cambridgeshire) · civil
- [National Gas](https://jobs.nationalgas.com/content/Application-Process/) · energy
- [RWE](https://www.rwe.com/en/rwe-careers-portal/early-careers/graduate-programmes/) · energy
- [ScottishPower](https://www.scottishpower.com/people_careers/careers/graduate_programmes) · electrical
- [Severn Trent](https://www.careers.severntrent.com/job/Coventry-Graduate-Engineering-Design-Process-Engl/1378136657/) · environmental
- [Unilever](https://careers.unilever.com/en/uk-and-ireland-early-career-UFLP-Research-and-Development) · manufacturing
- [Vodafone](https://careers.vodafone.com/early-careers/application-process/) · systems

## Mock quality checks

- [x] Double the opening bank from 12 to 24 calculation types and check the answers independently.
- [x] Keep the 4 easy, 10 medium, 4 hard and 2 very hard split.
- [x] Check 12 successive draws for each of the 16 disciplines using the first listed employer and seeds 97 to 1,164 in increments of 97. Check technical questions for exact repeats across the sequence and repeated methods on adjacent papers. See `tests/planAssessment.test.mjs`.
- [x] Check figures for the fifth specialist challenge in each discipline across 16 parameter values. See `tests/engineeringDiagrams.test.mjs`.

History is bounded and local to the browser. Questions can recur as the relevant pool runs out or on a different device.
