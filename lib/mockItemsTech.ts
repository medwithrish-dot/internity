import { type Calculation, type Random } from "./mockItemsCore.ts";

export function techCases(role: string, r: Random): Calculation[] {
  const x = r(13, 49),
    y = r(5, 9),
    z = r(2, 4),
    a = r(70, 93),
    p = 5 * r(4, 8),
    b = 5 * r(11, 16),
    k = x * y;
  switch (role) {
    case "software":
      return [
        [
          "Loop tracing",
          `A counter starts at ${x}. For each integer i from 1 through ${y}, it adds ${z} × i. What does the counter return?`,
          x + (z * y * (y + 1)) / 2,
          `Sum the first ${y} integers, scale by ${z} and include the initial counter. ${x} + ${z} × ${y} × ${y + 1} ÷ 2`,
          [(z * y * (y + 1)) / 2, x + (z * y * (y - 1)) / 2],
        ],
        [
          "Pagination",
          `An endpoint returns at most ${x} items per page, filling pages in order. How many pages hold ${k + z} items?`,
          y + 1,
          `After ${y} full pages, ${z} items need another page. ${y} + 1`,
          [y, y + z],
        ],
        [
          "Memoisation",
          `A function runs on ${x} distinct inputs, each requested ${y} times. Starting with an empty cache and no evictions, how many requests are served from cache?`,
          x * (y - 1),
          `The first call for each input misses. ${x} × ${y - 1}`,
          [k, x],
        ],
        [
          "Concurrency",
          `Three tasks taking ${x}, ${a} and ${y} ms start together. A final step takes ${z} ms after all three complete. Find elapsed time in ms with no other delays.`,
          a + z,
          `Use the slowest parallel branch, then add the final step. ${a} + ${z}`,
          [a, x + y + a + z, x + z],
        ],
        [
          "Queue state",
          `A FIFO queue initially contains the integers 1 through ${x} in order. Remove the first ${y}, then append ${z} new jobs. What integer is now at the front?`,
          y + 1,
          `Appending at the tail leaves the next original element at the front. ${y} + 1`,
          [x - y + z, x - y, y],
        ],
        [
          "Test coverage",
          `A module has ${x * 10} executable lines and tests cover ${x * y} of them. A new test covers ${x} additional lines. What percentage is now covered?`,
          (y + 1) * 10,
          `Count distinct covered lines. 100 × (${x * y} + ${x}) ÷ ${x * 10}`,
          [y * 10],
        ],
        [
          "Nested loops",
          `An outer loop visits ${x} entries. For each it performs ${y} checks. On ${z} entries it performs one extra check. How many checks run?`,
          k + z,
          `Add the exceptions to the rectangular loop. ${x} × ${y} + ${z}`,
          [k, x * (y + z), k * z],
        ],
        [
          "Array indexing",
          `A zero-indexed array contains ${a} elements. A slice starts at index ${y} inclusive and stops at ${x} exclusive. How many elements are in the slice?`,
          x - y,
          `The end index is omitted. ${x} − ${y}`,
          [x - y + 1, a - y, x - y - 1],
        ],
      ];
    case "data":
      return [
        [
          "Join cardinality",
          `In an inner join, one key occurs ${y} times on the left and ${z} on the right. Another ${x} keys occur once on each side. No other keys match. Count result rows.`,
          x + y * z,
          `The repeated key contributes all matching pairs. ${y} × ${z} + ${x}`,
          [x + y + z, x + 1],
        ],
        [
          "Weighted mean",
          `A survey has ${x} people averaging ${y} points and ${3 * x} others averaging ${z} points. What is the overall mean?`,
          (y + 3 * z) / 4,
          `Weight the groups in the ratio 1 to 3. (${y} + 3 × ${z}) ÷ 4`,
          [(y + z) / 2, (3 * y + z) / 4],
        ],
        [
          "Distinct users",
          `A product had ${a} unique users on Monday and ${x} on Tuesday, including ${y} on both days. Count distinct users across both days.`,
          a + x - y,
          `Count the overlap once. ${a} + ${x} − ${y}`,
          [a + x, a + x - 2 * y],
        ],
        [
          "Median",
          `After removing a missing record, the values are ${a}, ${x}, ${z}, ${y}, ${x + 2} and ${a + 4}. What is the median?`,
          x + 1,
          `The two middle values in ascending order are ${x} and ${x + 2}. (${x} + ${x + 2}) ÷ 2`,
          [x, x + 2],
        ],
        [
          "Missing data",
          `A column has ${20 * x} rows, including ${2 * x} missing values and ${z * x} explicit zeros. What count does COUNT(column) return if it skips only missing entries?`,
          18 * x,
          `Zeros count as observations. ${20 * x} − ${2 * x}`,
          [(18 - z) * x, 20 * x],
        ],
        [
          "Aggregation",
          `A table records ${y} daily rows for each of ${x} stores in each of ${z} regions. Each store ID is unique within its region. How many rows remain after grouping by region and store ID?`,
          x * z,
          `Each region contributes one group per store. ${z} × ${x}`,
          [x * y * z, x],
        ],
        [
          "Outlier adjustment",
          `A dataset of 100 entries has an average of ${a}. One entry was overstated by ${x}. Keeping all entries, what is the corrected average?`,
          a - x / 100,
          `Spread the correction over 100 entries. ${a} − ${x} ÷ 100`,
          [a - x, a + x / 100],
        ],
        [
          "Percentile ranks",
          `A sorted sample contains ${x * 20} observations. Under nearest rank, the one-based index is the percentile fraction times sample size, rounded up. Which index gives the ${b}th percentile?`,
          (x * b) / 5,
          `The product is already an integer. ${b}% × ${x * 20}`,
        ],
      ];
    case "ai":
      return [
        [
          "Precision",
          `A classifier flags ${x * 20} records. Of these ${(x * b) / 5} are true positives. What percentage precision does the classifier achieve?`,
          b,
          `Divide true positives by all predicted positives. 100 × ${(x * b) / 5} ÷ ${x * 20}`,
          [100 - b],
        ],
        [
          "Recall",
          `A test set contains ${y * 100} genuine positives. A model misses ${p * y} and raises ${x} false alarms. What is recall as a percentage?`,
          100 - p,
          `Only genuine positives enter the denominator. 100 × (${y * 100} − ${p * y}) ÷ ${y * 100}`,
          [p],
        ],
        [
          "Model size",
          `A fully connected layer receives ${x} inputs and produces ${y} outputs. Each connection has one weight and each output has one bias. Count trainable parameters.`,
          k + y,
          `Include one bias per output. ${x} × ${y} + ${y}`,
          [k, k + x, x + y],
        ],
        [
          "Batch updates",
          `Training uses ${k + z} examples per epoch and batches of ${x}. Keep the last partial batch and update once per batch. How many updates occur in ${z} epochs?`,
          (y + 1) * z,
          `There are ${y} full batches plus one partial batch each epoch. ${y + 1} × ${z}`,
          [y * z, y + 1],
        ],
        [
          "Prediction error",
          `Three predictions differ from the true values by +${y}, −${z} and +${x}. What is their total squared error?`,
          x * x + y * y + z * z,
          `Square each residual before adding. ${y}² + ${z}² + ${x}²`,
          [(x + y - z) ** 2, x + y + z],
        ],
        [
          "Validation folds",
          `In ${y}-fold cross-validation, ${k} examples are divided into equal folds. How many examples train a single model if one fold is held out?`,
          k - x,
          `Hold out one fold of size ${x}. ${k} − ${x}`,
          [k, x],
        ],
        [
          "Thresholding",
          `Predicted probabilities in percent are ${x}, ${x + z}, ${x - z}, ${a}, ${y} and ${x}. How many are positive at an inclusive threshold of ${x}%?`,
          4,
          `Both exact matches qualify, as do ${x + z} and ${a}. 2 + 2`,
          [2, 3, 5],
        ],
        [
          "Linear prediction",
          `A regression uses prediction = intercept + weight × feature. The intercept is −${y}, the weight is ${z} and the feature is ${x}. Find the prediction.`,
          z * x - y,
          `Substitute the signed intercept. ${z} × ${x} − ${y}`,
          [z * x, z * x + y],
        ],
      ];
    case "product":
      return [
        [
          "Funnel conversion",
          `A product attracts ${x * 400} visitors. ${p}% sign up, then ${b}% of those activate. What percentage of visitors activate?`,
          (p * b) / 100,
          `Apply successive conversion rates. ${p} × ${b} ÷ 100`,
          [p + b, b - p],
        ],
        [
          "Retention",
          `Of a cohort of ${x * 20}, ${(p * x) / 5} never return after registration. Everyone else returns in week one. What percentage of that cohort returns in week one?`,
          100 - p,
          `Subtract non-returners from the original cohort. 100 × (${x * 20} − ${(p * x) / 5}) ÷ ${x * 20}`,
          [p],
        ],
        [
          "Relative lift",
          `Two versions were each shown to ${a * 100} visitors. A recorded ${x * 100} conversions and B recorded ${x * (100 + p)}. What is the relative lift in conversion from A to B, as a percentage?`,
          p,
          `Equal exposure allows a direct comparison of counts. 100 × (${x * (100 + p)} − ${x * 100}) ÷ ${x * 100}`,
        ],
        [
          "Recurring revenue",
          `A product starts with ${a} monthly subscribers. It adds ${x} and loses ${y}. Each remaining subscriber pays £${z} monthly. Find new monthly recurring revenue in pounds.`,
          (a + x - y) * z,
          `Use final active subscriptions. (${a} + ${x} − ${y}) × ${z}`,
          [a * z, (x - y) * z],
        ],
        [
          "Prioritisation",
          `Score a feature as reach × impact × confidence ÷ effort. Its reach is ${x * y}, impact ${z}, confidence ${b}% and effort ${y}. Find its score.`,
          (x * z * b) / 100,
          `Convert confidence to a fraction. ${x * y} × ${z} × ${b}% ÷ ${y}`,
          [x * z, x * z * b],
        ],
        [
          "Roadmap capacity",
          `A team has ${a * 10} hours and reserves ${p}% for maintenance. It has already committed ${x} feature hours. What feature capacity remains in hours?`,
          (a * (100 - p)) / 10 - x,
          `Remove the reserve and commitments. ${a * 10} × ${100 - p}% − ${x}`,
        ],
        [
          "Acquisition cost",
          `A campaign spends £${k} on placements and £${z * y} on production. It brings in ${y} new paying accounts. What was average acquisition cost in pounds per paying account?`,
          x + z,
          `Allocate both cost types to the new accounts. (${k} + ${z * y}) ÷ ${y}`,
          [x, x - z],
        ],
        [
          "Feature adoption",
          `There are ${a * 100} active accounts, of which ${x * 100} can access a new feature. ${x * b} use it. What is adoption among eligible accounts in percent?`,
          b,
          `Only eligible accounts belong in the denominator. 100 × ${x * b} ÷ ${x * 100}`,
          [100 - b],
        ],
      ];
    case "security":
      return [
        [
          "Access reviews",
          `An access review covers ${x} teams with ${y} entitlements each. ${z} per team have already been certified. How many reviews remain?`,
          x * (y - z),
          `Count uncertified entitlements in each team. ${x} × (${y} − ${z})`,
          [x * y - z, x * z],
        ],
        [
          "Training coverage",
          `An awareness programme has ${x * 100} assigned staff and a target of ${b}% completion. So far ${p}% have completed it. How many additional staff must complete it?`,
          x * (b - p),
          `Apply the percentage-point gap to the same staff count. ${x * 100} × ${b - p}%`,
          [x * p, x * b],
        ],
        [
          "Backup testing",
          `A backup review selects ${x} archives. Each has ${y} restore checks. ${z} archives fail exactly one check each and all other checks pass. Count individual checks that pass.`,
          k - z,
          `Deduct failing checks from total checks. ${x} × ${y} − ${z}`,
          [(x - z) * y, k],
        ],
        [
          "Endpoint inventory",
          `A register lists ${a * 10} devices. ${x} lack a named owner, ${y} lack a maintenance date and ${z} lack both. How many have both fields complete?`,
          a * 10 - x - y + z,
          `Subtract the incomplete union, adding back the overlap. ${a * 10} − ${x} − ${y} + ${z}`,
          [a * 10 - x - y],
        ],
        [
          "Review throughput",
          `A team has ${a} alerts to review. Each hour ${y} arrive and ${y + z} are reviewed where available. How many whole hours until the original queue plus arrivals can first be cleared?`,
          Math.ceil(a / z),
          `Net capacity is ${z} per hour. Round the hours up. ceil(${a} ÷ ${z})`,
        ],
        [
          "Control exceptions",
          `A review finds ${x} exceptions, each requiring ${y} minutes to document. ${z} exceptions each need ten extra minutes. What is the total documentation time in minutes?`,
          k + z * 10,
          `Add the extra minutes only to the affected exceptions. ${x} × ${y} + ${z} × 10`,
          [k, x * (y + 10)],
        ],
        [
          "Log retention",
          `Monitoring produces ${x} GB of logs per day. Keep ${y} days with ${z} copies in total. Without compression, what storage in GB is required?`,
          k * z,
          `Account for every retained copy. ${x} × ${y} × ${z}`,
          [k, k * (z + 1)],
        ],
        [
          "Audit sampling",
          `There are ${y} teams, each with ${x} distinct access records. The auditor checks ${z} per team, then ten additional records overall, all distinct. Count unchecked records.`,
          (x - z) * y - 10,
          `Subtract the team samples and the ten extra records. (${x} − ${z}) × ${y} − 10`,
        ],
      ];
    case "cloud":
      return [
        [
          "Autoscaling",
          `An instance supports ${x} requests per second at target utilisation. At ${k + z} requests per second, what is the minimum number of identical instances?`,
          y + 1,
          `The first ${y} instances leave ${z} requests per second uncovered. ${y} + 1`,
          [y, y + z],
        ],
        [
          "Compute spend",
          `A job runs ${y} machines at ${x}p per machine-hour for ${z} hours. What is the compute bill in pounds?`,
          (k * z) / 100,
          `Count machine-hours and convert pence to pounds. ${y} × ${x} × ${z} ÷ 100`,
          [k / 100, k * z],
        ],
        [
          "Availability budget",
          `A service can be unavailable for ${x} minutes this period. Two separate outages lasted ${y} and ${z} minutes. What signed balance in minutes remains on its allowance?`,
          x - y - z,
          `Subtract each interruption once. ${x} − ${y} − ${z}`,
          [x - y, x - z],
        ],
        [
          "Transfer cost",
          `A storage plan includes ${x} GB of outbound transfer and charges ${y}p for each extra GB. For ${a} GB sent, what bill in pence is due?`,
          (a - x) * y,
          `Charge only usage above the allowance. (${a} − ${x}) × ${y}`,
          [a * y, k],
        ],
        [
          "Redundant capacity",
          `A workload requires ${k} virtual CPUs even with one node unavailable. Each node provides ${x} virtual CPUs. What minimum number of nodes should be provisioned?`,
          y + 1,
          `Add a spare to the number required for service. ${k} ÷ ${x} + 1`,
        ],
        [
          "Request latency",
          `At ${b}% cache hit rate, hits take ${z} ms and misses take ${a} ms end to end. Find mean latency in milliseconds.`,
          (b * z + (100 - b) * a) / 100,
          `Weight the two end-to-end times. ${b}% × ${z} + ${100 - b}% × ${a}`,
          [(z + a) / 2],
        ],
        [
          "Data replication",
          `A ${x} TB dataset has one full copy in each of ${z} regions. Each copy occupies ${p}% of original size after compression. What is total storage in TB?`,
          (x * z * p) / 100,
          `Count each compressed copy. ${x} × ${z} × ${p}%`,
          [x * z, (x * p) / 100],
        ],
        [
          "Batch scheduling",
          `A platform runs at most ${x} jobs at once. Each takes exactly ${z} minutes. All ${k + 1} jobs arrive together. How many minutes until all finish, with immediate reuse of capacity?`,
          (y + 1) * z,
          `One final job requires another full wave. (${y} + 1) × ${z}`,
          [y * z, k + 1],
        ],
      ];
    default:
      throw new RangeError("Unknown technology role");
  }
}
