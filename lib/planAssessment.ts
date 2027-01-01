import { reasoningDraw } from "./reasoningMix.ts";
import { induction } from "./induction.ts";
import { casePuzzle } from "./casePuzzles.ts";
import { actuarialCases } from "./actuarialCases.ts";
import { branchFor } from "./branches.ts";
import { rotation } from "./questionRotation.ts";
import { networkPuzzle } from "./networkPuzzles.ts";
import { engineeringDraw } from "./engineeringDraw.ts";
import { branchCases } from "./branchTasks.ts";
import { subjectSkills } from "./subjectSkills.ts";
import { puzzle } from "./logicPuzzles.ts";
import { advancedCases, technicalCase } from "./advancedCases.ts";
import { subjectFor } from "./specialisms.ts";
import { subjectProblem } from "./subjectProblem.ts";
import type { Career } from "./careerPaths.ts";
import { assessmentSet, type MockQuestion } from "./mockQuestions.ts";
import {
  calc,
  randomFor,
  shuffle,
  type Calculation,
  type Random,
} from "./mockItemsCore.ts";

// Some career paths share a mock library. Give these paths distinct cases
// before drawing on their common skills, e.g. audit and financial accounting.
// Figures and decision rules belong to the examples only.
export function careerCases(id: string, r: Random): Calculation[] {
  const x = r(16, 30),
    y = r(6, 10),
    p = 5 * r(3, 7);
  const subject = subjectFor(id);
  if (subject) {
    const task = subjectProblem(id, r(25, 48));
    task[3] = subject.maths + " " + task[3];
    return [task];
  }
  switch (id) {
    case "law":
      return [
        [
          "Service credits",
          `A fictional service contract awards £${x} per full hour of disruption after the first two hours. A disruption lasts ${y} full hours. How many pounds does the customer receive?`,
          x * (y - 2),
          `Only hours beyond the two-hour allowance count. (${y} − 2) × ${x}`,
        ],
        [
          "Licence royalties",
          `Under a draft licence, the first £500 of sales each month earns no royalty. The royalty rate on the balance is ${y}%. Monthly sales reach £${x * 100}. How much is due in pounds?`,
          (x - 5) * y,
          `Subtract the monthly allowance before applying the rate. (${x * 100} − 500) × ${y}%`,
        ],
        [
          "Renewal notice",
          `For this exercise, a contract renews on project day ${x + 40}. Notice must arrive at least ${y} calendar days before renewal. Delivery takes three calendar days. What is the latest project day to send it?`,
          x + 40 - y - 3,
          `Work back from renewal by both the notice period and delivery time. ${x + 40} − ${y} − 3`,
        ],
        [
          "Purchase commitment",
          `A supply contract requires ${x * 100} units this year. The buyer has accepted ${(x - y) * 100} units and pays £4 for each unit short of the commitment. What is the shortfall charge in pounds?`,
          y * 400,
          `Apply the charge to the units missing. (${x * 100} − ${(x - y) * 100}) × 4`,
        ],
      ];
    case "disputes":
      return [
        [
          "Disclosure workload",
          `A case file contains ${x * 100} emails. The review platform removes ${p}% as duplicates. How many emails remain to be reviewed?`,
          x * (100 - p),
          `Keep the non-duplicate share. ${x * 100} × ${100 - p}%`,
        ],
        [
          "Settlement instalments",
          `A settlement of £${x * 10}k includes £${y * 10}k due on signing. The rest is split into five equal payments. How much is each payment in £k?`,
          (x - y) * 2,
          `Divide the unpaid portion into five. (${x * 10} − ${y * 10}) ÷ 5`,
        ],
        [
          "Hearing timetable",
          `A mock hearing has ${y} witnesses, each with ${x} minutes for evidence and 12 minutes for questions. Include one 30-minute break. How long is the session in minutes?`,
          y * (x + 12) + 30,
          `Add question time for each witness but take the break only once. ${y} × (${x} + 12) + 30`,
        ],
        [
          "Shared expert fees",
          `Three parties split a £${x * 600} expert invoice in the ratio 3 to 2 to 1. The second party already paid £${y * 100}. What does that party still owe in pounds?`,
          x * 200 - y * 100,
          `The second party bears two of six shares. ${x * 600} × 2 ÷ 6 − ${y * 100}`,
        ],
      ];
    case "corporate-law":
      return [
        [
          "Written approvals",
          `A fictional agreement requires support from holders of at least 75% of ${x * 100} voting shares. So far ${x * 60} shares support it. How many more supporting shares are needed?`,
          x * 15,
          `Use the total issued voting shares, then deduct votes secured. ${x * 100} × 75% − ${x * 60}`,
        ],
        [
          "Escrow release",
          `From a £${x * 100}k purchase price, ${p}% goes into escrow. Under the agreement £${y * 10}k is paid out for accepted claims and the rest goes to the seller. What does the seller receive from escrow in £k?`,
          x * p - y * 10,
          `Deduct the claims from the retained amount. ${x * 100} × ${p}% − ${y * 10}`,
        ],
        [
          "Share subscription",
          `A founder holds ${x * y} of ${x * 20} shares. A new investor receives ${x * 5} newly issued shares. The founder buys none. What percentage of the enlarged share capital does the founder hold?`,
          4 * y,
          `Keep the founder’s numerator unchanged and increase the denominator. 100 × ${x * y} ÷ (${x * 20} + ${x * 5})`,
          [5 * y, 20, 100 - 4 * y],
        ],
        [
          "Completion documents",
          `A deal checklist has ${x} documents. Every document needs two signatures, and ${y} of the documents need one extra signature each. Eleven signatures have arrived. How many are still missing?`,
          2 * x + y - 11,
          `Start with two per document and add only the extra signatures. 2 × ${x} + ${y} − 11`,
        ],
      ];
    case "public-law":
      return [
        [
          "Consultation responses",
          `A public consultation receives ${x * 100} submissions. Reviewers set aside ${y * 10} duplicate submissions, then split the remaining submissions equally among five analysts. How many does each analyst receive?`,
          x * 20 - y * 2,
          `Remove duplicates before allocating work. (${x * 100} − ${y * 10}) ÷ 5`,
        ],
        [
          "Records release",
          `A fictional records request covers ${x * 20} pages. ${y} pages are withheld in full. Another ${p} pages are supplied with redactions. How many pages are supplied without redactions?`,
          x * 20 - y - p,
          `The withheld and redacted groups do not overlap. ${x * 20} − ${y} − ${p}`,
        ],
        [
          "Committee attendance",
          `For this fictional committee, a meeting needs at least two thirds of its ${x * 3} members present. Only ${x + y} are present. How many further members are needed?`,
          x - y,
          `Compare actual attendance with two thirds of the membership. ${x * 3} × 2 ÷ 3 − ${x + y}`,
        ],
        [
          "Review timetable",
          `An internal review starts at the beginning of day 1. It takes ${x} active days. The clock stops for ${y} full days during the review, and the team publishes two days after finishing. On which day does it publish?`,
          x + y + 2,
          `The review ends on day ${x + y} including the pause. ${x} + ${y} + 2`,
        ],
      ];
    case "civil":
      return [
        [
          "Paving area",
          `A rectangular courtyard measures ${x} m by ${y} m. A 12 square metre planting bed takes no paving. Allow 5% extra for cuts. How many square metres should be ordered?`,
          (x * y - 12) * 1.05,
          `Subtract the bed before adding the allowance. (${x} × ${y} − 12) × 1.05`,
        ],
        [
          "Excavation volume",
          `A straight trench has constant rectangular cross-section. It is ${x} m long, 2 m wide and ${y * 10} cm deep. What volume is removed in cubic metres?`,
          (x * y) / 5,
          `Convert depth from centimetres to metres first. ${x} × 2 × ${y * 10} ÷ 100`,
        ],
        [
          "Survey gradient",
          `A survey records a vertical rise of ${y} m over a horizontal run of ${y * x} m. Express the gradient as 1 in N. What is N?`,
          x,
          `Divide horizontal distance by vertical rise. ${y * x} ÷ ${y}`,
        ],
        [
          "Material order",
          `A drawing shows ${x * 100} identical tiles. The estimate adds ${p}% of that quantity for cutting waste. If ${y * 10} unused tiles are already on site, how many more should be ordered?`,
          x * (100 + p) - y * 10,
          `Include the waste allowance before deducting existing stock. ${x * 100} × ${100 + p}% − ${y * 10}`,
        ],
      ];
    case "mechanical":
      return [
        [
          "Lever torque",
          `A force of ${x} N points 30° anticlockwise from the horizontal, ${y * 10} cm to the right of a pivot. The lever is horizontal. What is the magnitude of its torque in N·m?`,
          (x * y) / 20,
          `The upward component turns the lever anticlockwise. Use only the perpendicular component. The force is ${x} × sin(30°) = ${x / 2} N perpendicular to the lever. Multiply by ${y / 10} m`,
        ],
        [
          "Gear speed",
          `A ${x}-tooth gear turns at ${y * 100} rpm. It drives a gear with ${x * 4} teeth. Assume speed is inversely proportional to tooth count. What is the driven speed in rpm?`,
          y * 25,
          `Multiply by driver teeth divided by driven teeth. ${y * 100} × ${x} ÷ ${x * 4}`,
        ],
        [
          "Useful power",
          `A test rig takes ${x * 100} W and loses ${p}% as heat. There are no other losses. What useful output remains in watts?`,
          x * (100 - p),
          `Only the remaining share becomes useful output. ${x * 100} × ${100 - p}%`,
        ],
        [
          "Cycle time",
          `A demonstrator completes one cycle every ${y} seconds. It runs for ${x * y} minutes without stopping. How many complete cycles does it perform?`,
          x * 60,
          `Convert minutes to seconds before dividing. ${x * y} × 60 ÷ ${y}`,
        ],
      ];
    case "electrical":
      return [
        [
          "Series resistance",
          `In an ideal circuit, two resistors of ${x} and ${y} ohms are in series. The voltage is ${(x + y) * (p / 5)} V. What power in watts is dissipated by the first resistor?`,
          x * (p / 5) ** 2,
          `Series resistances add. The current is ${(x + y) * (p / 5)} ÷ (${x} + ${y}) = ${p / 5} A. Use I²R for the first resistor`,
        ],
        [
          "Constant load",
          `A constant ${x * 100} W load runs for ${y} hours. What energy does it consume in kilowatt-hours? One kilowatt equals 1,000 watts.`,
          (x * y) / 10,
          `Convert watts to kilowatts, then multiply by time. ${x * 100} ÷ 1000 × ${y}`,
        ],
        [
          "Pulse duty",
          `A test signal is high for ${y} milliseconds in every ${y * 5} millisecond cycle. What percentage of each cycle is high?`,
          20,
          `Duty is the high duration as a share of total time. 100 × ${y} ÷ ${y * 5}`,
          [5, 25, 80],
        ],
        [
          "Sample storage",
          `A sensor generates ${x * 1000} samples per second for ${y} seconds. Each sample occupies two bytes. How many kilobytes are stored if one kilobyte is 1,000 bytes and there is no overhead?`,
          x * y * 2,
          `Multiply sample rate, duration and bytes per sample. ${x * 1000} × ${y} × 2 ÷ 1000`,
        ],
      ];
    case "chemical":
      return [
        [
          "Blend composition",
          `A ${x * 100} kg batch of fruit drink contains ${p}% juice by mass. Another ${y * 10} kg of water is added with no losses. How many kilograms of juice are now present?`,
          x * p,
          `Water changes the concentration but adds no juice. ${x * 100} × ${p}%`,
        ],
        [
          "Tank inventory",
          `A tank initially holds 100 litres of water. Water enters at ${x} litres per minute and leaves at ${y} litres per minute for five minutes. With no other flows or overflow, how many litres remain?`,
          100 + 5 * (x - y),
          `Add the net flow over five minutes. 100 + 5 × (${x} − ${y})`,
        ],
        [
          "Dry solids",
          `A dryer takes ${x * 100} kg of wet paper containing ${p}% water by mass. All solids remain and the finished paper is 90% solids. What is the finished mass in kg, rounded to two decimal places?`,
          Math.round((x * (100 - p) * 100) / 0.9) / 100,
          `The incoming solid mass equals 90% of the finished mass. ${x * 100} × ${100 - p}% ÷ 0.90`,
        ],
        [
          "Recovery yield",
          `A sorting line receives ${x * 100} kg of mixed plastic. Of this, ${p}% is the target polymer. The line recovers 80% of the target. How many kilograms of target polymer does it recover?`,
          x * p * 0.8,
          `Apply the recovery fraction only to the target polymer. ${x * 100} × ${p}% × 80%`,
        ],
      ];
    case "aerospace":
      return [
        [
          "Wind tunnel sampling",
          `A wind tunnel session lasts ${x} seconds. Sensors record ${y} readings per second during the final part of the session, skipping the first four seconds. How many readings are recorded?`,
          (x - 4) * y,
          `Subtract the warm-up time before multiplying. (${x} − 4) × ${y}`,
        ],
        [
          "Model scale",
          `A museum builds a 1 to ${x} scale model of an aircraft with a wingspan of ${x * y} metres. What is the model wingspan in centimetres?`,
          y * 100,
          `Divide by the scale factor then convert metres to centimetres. ${x * y} ÷ ${x} × 100`,
        ],
        [
          "Telemetry delay",
          `A simulated telemetry packet spends ${x} milliseconds in transmission and ${y} milliseconds in processing. The next packet starts after both stages finish. How long do 50 packets take in milliseconds?`,
          (x + y) * 50,
          `The stages do not overlap. (${x} + ${y}) × 50`,
        ],
        [
          "Test mass",
          `A display model weighs ${x * 10} kg including ${y} identical panels weighing 3 kg each. A new set of panels weighs 2 kg each. What is the updated total mass in kg?`,
          x * 10 - y,
          `Each panel loses one kilogram. ${x * 10} − ${y} × (3 − 2)`,
        ],
      ];
    case "systems":
      return [
        [
          "Requirement traceability",
          `A system has ${x * 10} requirements. Of these, ${y} lack an owner and another five lack a linked test. All others have both. How many have both an owner and a test?`,
          x * 10 - y - 5,
          `The two missing groups are separate. ${x * 10} − ${y} − 5`,
        ],
        [
          "Integration interfaces",
          `Each of ${y} modules needs one interface with every other module. An interface works both ways. How many distinct interfaces are required?`,
          (y * (y - 1)) / 2,
          `Each module meets ${y - 1} others. Each pair appears twice in that count. ${y} × ${y - 1} ÷ 2`,
        ],
        [
          "Parallel integration",
          `Two tasks start together. One takes ${x} days and the other takes ${x + y} days. A four-day integration task can start only after both finish. What is the minimum elapsed time in days?`,
          x + y + 4,
          `Use the longer parallel duration and add the shared task. ${x + y} + 4`,
        ],
        [
          "Buffer occupancy",
          `A data buffer starts empty. It receives ${x} messages per second and forwards ${y} per second for 30 seconds. With no drops or other traffic, how many messages remain?`,
          (x - y) * 30,
          `Multiply the net inflow by the duration. (${x} − ${y}) × 30`,
        ],
      ];
    case "audit":
      return [
        [
          "Sample projection",
          `An audit sample covers £${x}k of invoices. The sample overstates expenses by £${y * 100}. Project the same error rate across £${x * 20}k of invoices. What overstatement in pounds does that suggest?`,
          y * 2000,
          `The population value is 20 times the sample value. Scale the observed error by the same factor. ${y * 100} × 20`,
        ],
        [
          "Cut-off testing",
          `Your client recorded December sales of £${x * 10}k. That includes £${y}k delivered in January and excludes £4k delivered in December. Sales count on delivery. What should December sales be in £k?`,
          x * 10 - y + 4,
          `Remove next month's deliveries and add the omitted December deliveries. ${x * 10} − ${y} + 4`,
        ],
        [
          "Inventory count",
          `The ledger lists ${x * 100} units. You count ${x * 100 - y} units on site and confirm three more owned units in transit. At £${x} per unit, how many pounds is the ledger overstated by?`,
          (y - 3) * x,
          `The shortfall falls by three once the units in transit are included. (${y} − 3) × ${x}`,
        ],
        [
          "Error aggregation",
          `Three separate errors overstate profit by £${x}k, £${y}k and £3k. For this review, the team escalates a total above £20k. How far above the threshold is the total in £k?`,
          x + y + 3 - 20,
          `All three errors point the same way. ${x} + ${y} + 3 − 20`,
        ],
      ];
    case "accounting":
      return [
        [
          "Bank reconciliation",
          `A bank statement closes at £${x * 100}. Deposits of £${y * 100} and payments of £240 already in the cash book have yet to reach the bank. With no other differences, what is the cash book balance in pounds?`,
          (x + y) * 100 - 240,
          `Add deposits and subtract payments missing from the statement. ${x * 100} + ${y * 100} − 240`,
        ],
        [
          "Closing accrual",
          `Contractors bill £${x} per hour. They worked ${y * 10} hours this month. Invoices for 30 hours are already in the ledger. What extra expense in pounds should the team accrue?`,
          x * (y * 10 - 30),
          `Only the unbilled hours need an accrual. (${y * 10} − 30) × ${x}`,
        ],
        [
          "Gross margin",
          `A retailer pays £${x * 3} per item and sells each for £${x * 4}. What is gross profit as a percentage of sales?`,
          25,
          `The denominator is the selling price. 100 × ${x} ÷ ${x * 4}`,
          [33.3333, 75, 20],
        ],
        [
          "Bad debt allowance",
          `A business wants an allowance of ${y}% on £${x * 1000} of receivables. The allowance already stands at £500. How many pounds should it add?`,
          x * 10 * y - 500,
          `Subtract the existing allowance from the required balance. ${x * 1000} × ${y}% − 500`,
        ],
      ];
    case "actuarial":
      return [
        [
          "Survival probability",
          `In a simplified model, 90% of members stay for year one and ${100 - y}% of those stay for year two. What percentage of the original members stay for both years?`,
          0.9 * (100 - y),
          `The second rate applies to the year-one survivors. 90% × ${100 - y}`,
        ],
        [
          "Expected payout",
          `A benefit pays £${x * 1000} on an event with a ${y}% chance, and £500 otherwise. What is the expected payout in pounds?`,
          x * 10 * y + 5 * (100 - y),
          `Weight each payout by the chance of its own outcome. ${x * 1000} × ${y}% + 500 × ${100 - y}%`,
        ],
        [
          "Claims development",
          `Claims paid so far are £${x}m. Your model projects ultimate payments at 1.25 times the paid amount. What reserve in £m covers future payments?`,
          x * 0.25,
          `Only the unpaid share needs reserving. ${x} × (1.25 − 1)`,
        ],
        [
          "Exposure weighting",
          `An insurer covers ${x * 10} lives for the full year and ${y * 12} more for five months each. How many life-years of exposure is that?`,
          x * 10 + y * 5,
          `Count each part-year life for five twelfths of a year. ${x * 10} + ${y * 12} × 5 ÷ 12`,
        ],
      ];
    case "insurance":
      return [
        [
          "Policy limit",
          `A policy subtracts a £${y * 100} excess, then caps payment at £${x * 100}. A customer suffers a £${(x + y + 2) * 100} loss. How many pounds must the customer cover?`,
          (y + 2) * 100,
          `The amount after the excess still exceeds the cap. Deduct the capped payment from the loss. ${(x + y + 2) * 100} − ${x * 100}`,
        ],
        [
          "Policy renewals",
          `Of ${x * 100} policies up for renewal, ${p}% lapse. The insurer also writes ${y * 100} new policies. How many policies are now active?`,
          x * (100 - p) + y * 100,
          `Add new policies to renewals. ${x * 100} × ${100 - p}% + ${y * 100}`,
        ],
        [
          "Broker remuneration",
          `A broker earns ${y}% commission on £${x * 1000} in premiums. Cancellations reverse £2,000 of those premiums and the matching commission. How much commission remains in pounds?`,
          (x - 2) * 10 * y,
          `Calculate commission only on premiums still in force. (${x * 1000} − 2,000) × ${y}%`,
        ],
        [
          "Underwriting result",
          `A portfolio earned £${x}m in premiums, incurred £${y}m in claims and spent £4m on operations. Investments earned £2m. What is underwriting profit alone in £m?`,
          x - y - 4,
          `Exclude investment income and deduct claims and expenses. ${x} − ${y} − 4`,
        ],
      ];
    case "tax":
      return [
        [
          "Taxable profit",
          `For this exercise, a £${x}k accounting profit includes £${y}k of expenses that the tax rules disallow. A further £3k allowance applies only for tax. What is taxable profit in £k?`,
          x + y - 3,
          `Add back disallowed costs and deduct the extra allowance. ${x} + ${y} − 3`,
        ],
        [
          "Tax-inclusive price",
          `A fictional sales tax adds 20% to the net price. A customer pays £${12 * x} including tax. How much of the payment in pounds is tax?`,
          2 * x,
          `Tax is 20 of every 120 paid. ${12 * x} × 20 ÷ 120`,
        ],
        [
          "Marginal bands",
          `In a toy tax system, the first £10k of profit attracts 10% tax and the rest attracts ${p}%. How many pounds of tax apply to £${x}k profit?`,
          1000 + (x - 10) * 10 * p,
          `Tax each band separately. 1,000 + ${(x - 10) * 1000} × ${p}%`,
        ],
        [
          "Loss relief",
          `Under the case rules, a business can offset a £${y}k loss against £${x}k of current profit in full. What is the tax saving in pounds at a flat ${p}%?`,
          y * 10 * p,
          `Profit exceeds the available loss. The entire loss shelters profit. ${y * 1000} × ${p}%`,
        ],
      ];
    case "corporate-banking":
      return [
        [
          "Facility headroom",
          `A borrower has a £${x}m revolving credit line, £${y}m drawn and £2m of guarantees that use the same limit. How many £m remain available?`,
          x - y - 2,
          `Both drawings and guarantees consume the limit. ${x} − ${y} − 2`,
        ],
        [
          "Interest cover",
          `A lender requires operating profit of at least three times annual interest. Annual interest is £${y}m. What minimum operating profit in £m meets this covenant?`,
          y * 3,
          `Multiply interest by the required coverage multiple. ${y} × 3`,
        ],
        [
          "Undrawn fees",
          `A bank charges 0.5% annually on the undrawn balance of a £${x}m facility. With £${y}m drawn all year, what fee is due in £k?`,
          (x - y) * 5,
          `Convert the unused amount from millions to thousands first. (${x} − ${y}) × 1,000 × 0.5%`,
        ],
        [
          "Borrowing base",
          `A bank lends against 80% of eligible invoices. A borrower has £${x}m of invoices, including £${y}m that are ineligible. What credit in £m can the invoices support?`,
          0.8 * (x - y),
          `Apply the advance rate to eligible invoices only. (${x} − ${y}) × 80%`,
        ],
      ];
    case "corporate-finance":
    case "deals":
      return [
        [
          "Normalised earnings",
          `A target reports £${x}m EBITDA after a one-off £${y}m cost and a one-off £2m gain. Remove both to find recurring EBITDA in £m.`,
          x + y - 2,
          `Reverse the cost and remove the gain. ${x} + ${y} − 2`,
        ],
        [
          "Deferred consideration",
          `A buyer pays £${x}m now and £${(y * 11) / 10}m in one year. At a 10% annual discount rate, what is the present cost in £m?`,
          x + y,
          `Discount only the later payment. ${x} + ${(y * 11) / 10} ÷ 1.10`,
        ],
        [
          "Sale proceeds",
          `The seller receives £${x}m for its shares. An escrow account holds back ${p}% of this amount and the seller pays £1m in fees at completion. What cash in £m is available immediately?`,
          (x * (100 - p)) / 100 - 1,
          `Apply the holdback to the gross proceeds first. ${x} × ${100 - p}% − 1`,
        ],
        [
          "Investment payback",
          `A project costs £${x * y}k now and generates £${x}k in annual cash savings after maintenance. How many years is the simple payback period?`,
          y,
          `Divide the upfront investment by annual cash saved. ${x * y} ÷ ${x}`,
        ],
      ];
    case "fintech":
      return [
        [
          "Payment acceptance",
          `A gateway approves ${100 - y}% of ${100 * x} initial requests. Half the declined requests succeed on retry. What percentage of the original requests ultimately succeeds?`,
          100 - y / 2,
          `Only half the initial declines still fail. 100 − ${y} ÷ 2`,
        ],
        [
          "Payment fees",
          `A merchant processes ${x * 100} purchases of £${y} each. The processor charges 1% of value plus 10p per payment. How many pounds does it charge in total?`,
          x * (y + 10),
          `The fee per purchase in pence is the price in pounds plus ten. ${x * 100} × (${y} + 10) ÷ 100`,
        ],
        [
          "Settlement reconciliation",
          `A platform collects £${x}k, refunds £${y}k and pays £200 processing fees. What should reach the merchant bank account in pounds?`,
          (x - y) * 1000 - 200,
          `Remove refunds and fees, keeping all amounts in pounds. ${x * 1000} − ${y * 1000} − 200`,
        ],
        [
          "Dispute rate",
          `There are ${y} disputed card payments in a batch of 2,000. What is the dispute rate in basis points, where one basis point is 0.01%?`,
          y * 5,
          `A full batch represents 10,000 basis points. ${y} ÷ 2,000 × 10,000`,
        ],
      ];
    case "tech-consulting":
      return [
        [
          "Migration cost",
          `A client runs two systems together for ${y} months. Hosting costs £${x}k per month for the old system and £5k for the new one. With a £4k setup fee, what is total transition spending in £k?`,
          (x + 5) * y + 4,
          `Pay for both systems each month and add setup once. (${x} + 5) × ${y} + 4`,
        ],
        [
          "Rollout capacity",
          `A consultancy needs to train ${x * 100} staff. Each of four trainers can train 25 people per day. How many days does full training take?`,
          x,
          `Daily capacity is 100 people. ${x * 100} ÷ (4 × 25)`,
        ],
        [
          "Automation savings",
          `A new process saves ${y} minutes on each of ${x * 60} weekly requests. Quality checks add three hours a week. How many net hours are saved weekly?`,
          x * y - 3,
          `Convert minutes to hours before allowing for checks. ${y} × ${x * 60} ÷ 60 − 3`,
        ],
        [
          "Adoption gap",
          `The client wants 80% of ${x * 100} employees using a tool weekly. ${p}% already do. How many more weekly users are needed?`,
          (80 - p) * x,
          `Multiply the percentage point gap by the employee count. (80 − ${p}) × ${x * 100} ÷ 100`,
        ],
      ];
    case "consulting":
      return [
        [
          "Market sizing",
          `A client targets ${x * 1000} local households. ${p}% buy ${y} refills per year at £5 each. Assuming no other buyers, what is annual market revenue in £k?`,
          (x * p * y * 5) / 100,
          `Multiply households in thousands by the buying share and annual spend per buyer. ${x} × ${p}% × ${y} × 5`,
        ],
        [
          "Pricing trade-off",
          `A client raises unit prices by 10% and expects sales volume to fall by 5%. What is the percentage change in revenue?`,
          4.5,
          `Apply both changes to the same starting revenue. 100 × (1.10 × 0.95 − 1)`,
          [5, 15, 5.5],
        ],
        [
          "Store economics",
          `A shop must cover £${x * 100} in monthly overheads. Each order brings in £${y + 10} and costs £${y} to fulfil. How many monthly orders cover overheads exactly?`,
          x * 10,
          `Each order contributes £10. ${x * 100} ÷ (${y + 10} − ${y})`,
        ],
        [
          "Utilisation",
          `A consultant bills ${y * 3} hours in a 40-hour week. What percentage of available hours did the client pay for?`,
          y * 7.5,
          `Use 40 hours as the denominator. ${y * 3} ÷ 40 × 100`,
        ],
        [
          "Channel overlap",
          `A chain expects ${x * 100} online orders. ${p}% will replace existing shop orders, one for one. How many orders are genuinely additional?`,
          x * (100 - p),
          `Exclude orders moving between channels. ${x * 100} × ${100 - p}%`,
        ],
        [
          "Cost reduction",
          `A client spends £${x}m on operations. Logistics accounts for ${p}% of spending. If logistics costs fall 20%, how much does total spending fall in £k?`,
          x * p * 2,
          `Only logistics changes. ${x * 1000} × ${p}% × 20%`,
        ],
        [
          "Sales mix",
          `A company sells three basic packages at £${x} each for every premium package at £${x + 20}. What is the weighted average selling price in pounds?`,
          x + 5,
          `One quarter of sales carries a £20 premium. ${x} + 20 ÷ 4`,
        ],
        [
          "Capacity constraint",
          `Each order needs one preparation and one packing step. Preparation handles ${x} orders per hour and packing handles ${x - y}. How many orders can the business finish in an eight-hour shift at steady capacity?`,
          8 * (x - y),
          `Packing is the slower stage. 8 × ${x - y}`,
        ],
        [
          "Process improvement",
          `A queue takes ${x} minutes to clear. A redesign cuts this by ${y} minutes per queue. How many hours does that save across 120 queues?`,
          y * 2,
          `Only the time saved matters. 120 × ${y} ÷ 60`,
        ],
        [
          "Distribution network",
          `Each depot can serve 100 shops. A client operates ${x * 100 + y} shops. At full capacity, how many depots are needed?`,
          x + 1,
          `One partial depot is still required. Round up ${x * 100 + y} ÷ 100`,
        ],
        [
          "Market share",
          `A market grows from £100m to £125m. A client's sales hold steady at £${x}m. By how many percentage points does its market share fall?`,
          x * 0.2,
          `Subtract the new share from the original share. ${x} − 100 × ${x} ÷ 125`,
        ],
        [
          "Pilot economics",
          `A pilot saves £${x}k each month before a £${y}k monthly service charge. The client also pays £20k upfront. What is the net saving in £k over six months?`,
          6 * (x - y) - 20,
          `Deduct the monthly charge each month and the upfront cost once. 6 × (${x} − ${y}) − 20`,
        ],
      ];
    default:
      return branchCases(id, x, y);
  }
}

export function planAssessment(
  career: Pick<Career, "id" | "role">,
  company: string,
  seed = 1,
  history: readonly string[] = [],
): MockQuestion[] {
  const { order, freshMix } = rotation(history);
  const r = randomFor(career.id + "/" + company.toLowerCase(), seed);
  // Each aligned block of three papers has twelve distinct technical skills.
  const first = r(0, 32) * 3 + 1;
  const base = assessmentSet(career.role, first);
  const makeCore = () => [
    ...careerCases(career.id, r).map((item) => technicalCase(r, item)),
    ...actuarialCases(career.id, r).map((item) => technicalCase(r, item)),
    ...subjectSkills(career.role, career.id, r, "Woodbank"),
  ];
  const technical: MockQuestion[] = makeCore();
  const pools = [base];
  if (history.length) {
    const deck = shuffle(
      Array.from({ length: 100 }, (_, i) => i + 1),
      r,
    );
    for (const n of deck.slice(0, 16))
      pools.push(assessmentSet(career.role, n));
  }
  if (history.length) {
    // Generate replacement data for methods that occurred in an earlier paper.
    technical.push(...makeCore(), ...makeCore());
    if (career.role !== "engineering") {
      for (const p of pools) technical.push(...p.filter((q) => q.technical));
    }
  }
  for (let offset = 0; technical.length < 12; offset++) {
    const p = offset === 0 ? base : assessmentSet(career.role, first + offset);
    technical.push(...p.filter((q) => q.technical));
  }
  const mixed = freshMix(pools.map((p) => p.filter((q) => !q.technical))).map(
    (q) => {
      if (
        !company ||
        !["Communication", "Workplace judgement"].includes(q.skill)
      )
        return q;
      return {
        ...q,
        prompt: `Imagine you are on placement at ${company}. ${q.prompt}`,
      };
    },
  );
  const logicIndex = mixed.findIndex((q) => q.skill === "Deductive logic");
  const drawLogic = (count: number, make: (i: number) => MockQuestion) =>
    order(
      shuffle(
        Array.from({ length: count }, (_, i) => i),
        r,
      )
        .slice(0, history.length ? count : 1)
        .map(make),
    )[0];
  if (logicIndex >= 0)
    mixed[logicIndex] = drawLogic(40, (i) =>
      i >= 30
        ? induction(i - 30, r(0, 11))
        : i < 20
          ? puzzle(i, r(15, 145))
          : casePuzzle(i - 20, r(0, 124)),
    );
  // Keep the introductory task, then move from short judgements and direct
  // calculations towards multi-stage technical decisions. Bands are practice
  // guidance, not a percentile or psychometric calibration.
  const unique = new Map<string, MockQuestion>();
  for (const q of order(technical))
    if (!unique.has(q.skill)) unique.set(q.skill, q);
  const [lead, ...rest] = [...unique.values()].slice(0, 9);
  const finish = advancedCases(career, r, history);
  const complexity = (q: MockQuestion) =>
    (q.table ? 2 : 0) +
    (q.pattern ? 2 : 0) +
    (q.explanation.match(/[×÷+−%]/g)?.length ?? 0) +
    q.prompt.length / 130;
  const ranked = (items: MockQuestion[]) =>
    shuffle(items, r).sort((a, b) => complexity(a) - complexity(b));
  if (career.role === "engineering") {
    const { allowed, take } = engineeringDraw(career.id, company, r, history);
    // On retakes the extra copies of specialist tasks can fill the raw
    // quota without adding any new methods. Reuse the existing paper draws
    // for relevant alternatives and keep the best version of each skill.
    if (history.length) {
      const alternatives = pools.flatMap((p) =>
        p.filter((q) => q.technical && allowed.has(q.skill)),
      );
      const candidates = order([...unique.values(), ...alternatives]);
      unique.clear();
      for (const q of candidates)
        if (!unique.has(q.skill)) unique.set(q.skill, q);
    }
    function warmups(x: number, y: number) {
      const starters: Calculation[] = [
        [
          "Reference error",
          `A probe shows ${x + y} °C in a bath known to be ${x} °C. Its error is constant. It then reads ${5 * x + y} °C. What is the true temperature rise above the bath in °C?`,
          4 * x,
          `The probe reads ${y} degrees high. Correct the second reading to ${5 * x} °C and subtract the bath temperature. ${5 * x} − ${x}`,
          [5 * x, 4 * x + y, 4 * x - y],
        ],
        [
          "Missing trial",
          `A test rig completed 4 runs with a mean duration of ${x + y} seconds. The first 3 runs took ${x}, ${x + y} and ${x + y - 1} seconds. How long did the last run take in seconds?`,
          x + 2 * y + 1,
          `The total time is ${4 * (x + y)} seconds. Remove the three recorded times. ${4 * (x + y)} − ${x} − ${x + y} − ${x + y - 1}`,
          [x, x + 2 * y, 4 * (x + y)],
        ],
        [
          "Inspection threshold",
          `At least 95% of a lot of ${20 * (x + y)} parts must pass. Inspectors have already rejected ${x} parts. How many more can fail without missing the target?`,
          y,
          `At most 5% may fail. That permits ${x + y} failures. Subtract the rejects to date. ${x + y} − ${x}`,
          [x + y, y - 1, y + 1],
        ],
        [
          "Calibration mass",
          `An empty tray weighs ${10 * y} g. With ${x} matching components it weighs ${10 * y + x * (x + y)} g. What is the mass of one component in grams?`,
          x + y,
          `Remove the tray before dividing by the number of components. (${10 * y + x * (x + y)} − ${10 * y}) ÷ ${x}`,
          [x * (x + y), x, x + 2 * y],
        ],
        [
          "Conveyor pitch",
          `Carriers are spaced ${5 * y} cm apart on a moving belt. The line passes ${12 * x} carriers per minute at a steady rate. How fast does the belt move in cm/s?`,
          x * y,
          `Every passing carrier advances one pitch. Multiply the spacing by the rate and convert minutes to seconds. ${5 * y} × ${12 * x} ÷ 60`,
          [60 * x * y, 5 * x * y, 2 * x * y],
        ],
        [
          "Wheel slip",
          `A wheel has a circumference of ${10 * x} cm. Over ${5 * y} turns the measured distance is 80% of the rolling distance without slip. How far did it travel in metres?`,
          0.4 * x * y,
          `Multiply turns by circumference, keep four fifths and convert centimetres to metres. ${5 * y} × ${10 * x} × 0.8 ÷ 100`,
          [0.5 * x * y, 0.1 * x * y, 4 * x * y],
        ],
        [
          "Panel border",
          `A rectangular opening measures ${10 * x} cm by ${10 * y} cm. A frame extends ${y} cm inwards from each edge. What clear area remains in square centimetres?`,
          (10 * x - 2 * y) * 8 * y,
          `Both dimensions lose twice the border width. Multiply the remaining spans. ${10 * x - 2 * y} × ${8 * y}`,
          [100 * x * y, (10 * x - y) * 9 * y, 80 * x * y],
        ],
        [
          "Drain gradient",
          `A drain falls 1 cm for every ${10 * y} cm of horizontal distance. It starts at a height of ${15 * x + y} cm and runs ${x * y} m horizontally. What is its end height in cm?`,
          5 * x + y,
          `Convert the run to ${100 * x * y} cm and divide by ${10 * y} to find the fall. Subtract ${10 * x} cm from the starting height. ${15 * x + y} − ${10 * x}`,
          [5 * x, 10 * x + y, 15 * x + y],
        ],
        [
          "Tank drawdown",
          `A tank holds ${12 * x * y} L. Water drains at ${3 * y} L/min while an inlet supplies ${y} L/min. After how many minutes is the tank half full if it started full?`,
          3 * x,
          `Half the volume is ${6 * x * y} L. The net loss is ${2 * y} L/min. Divide ${6 * x * y} by ${2 * y}`,
          [2 * x, 6 * x, 1.5 * x],
        ],
        [
          "Dilution target",
          `A tank contains ${x} L of a solution with ${5 * y} g of salt per litre. Only water is added. How many litres of water must be added to reach ${y} g/L?`,
          4 * x,
          `Salt mass stays at ${5 * x * y} g. The final volume must be ${5 * x} L. Subtract the starting volume. ${5 * x} − ${x}`,
          [5 * x, 3 * x, x],
        ],
        [
          "Indicator pulse",
          `A sensor draws ${5 * x} mA for ${y} ms of every 10 ms cycle and zero current otherwise. What is its mean current in mA?`,
          (x * y) / 2,
          `The sensor draws current for ${y} tenths of each cycle. Weight the peak current by this fraction. ${5 * x} × ${y} ÷ 10`,
          [5 * x, x * y, x * y * 5],
        ],
        [
          "Data packets",
          `A device sends ${x} packets per second. Each packet carries ${8 * y} bytes of measurements and 4 header bytes. How many bytes are sent in 5 seconds including headers?`,
          5 * x * (8 * y + 4),
          `Add the header once per packet. There are ${5 * x} packets, each containing ${8 * y + 4} bytes. Multiply ${5 * x} × ${8 * y + 4}`,
          [40 * x * y, 5 * x * 8 * y + 4, x * (8 * y + 4)],
        ],
        [
          "Material yield",
          "After machining removes 20% of a metal blank, the finished part weighs " +
            4 * x +
            " g. The metal has a density of 5 g/cm³. What was the original volume in cm³?",
          x,
          "The remaining mass represents four fifths. The original mass was " +
            4 * x +
            " × 5 ÷ 4 = " +
            5 * x +
            " g. Divide by the density. " +
            5 * x +
            " ÷ 5",
          [(4 * x) / 5, 5 * x, (6 * x) / 5],
        ],
        [
          "Return journey",
          "A robot travels " +
            2 * x * y +
            " m at " +
            y +
            " m/s and returns the same distance at " +
            2 * y +
            " m/s. It stops for " +
            x +
            " seconds before returning. What is its average speed in m/s over the whole trip, including the stop?",
          y,
          "The two legs take " +
            2 * x +
            " s and " +
            x +
            " s. Including the stop gives " +
            4 * x +
            " s. Divide total distance by elapsed time. " +
            4 * x * y +
            " ÷ " +
            4 * x,
          [(4 * y) / 3, 1.5 * y, y / 2],
        ],
        [
          "Bracing length",
          "A rectangular frame is " +
            3 * x +
            " cm wide and " +
            4 * x +
            " cm high. A diagonal brace needs an extra " +
            y +
            " cm beyond each corner for fixing. How long should the brace be in cm?",
          5 * x + 2 * y,
          "The frame sides are 3 and 4 times " +
            x +
            ". By Pythagoras the diagonal is 5 × " +
            x +
            " = " +
            5 * x +
            " cm. Add both tabs. " +
            5 * x +
            " + 2 × " +
            y,
          [5 * x, 5 * x + y, 7 * x + 2 * y],
        ],
        [
          "Gear train",
          "A " +
            2 * x +
            "-tooth gear drives a " +
            5 * x +
            "-tooth gear. The driver turns at " +
            30 * y +
            " rpm. How many full turns does the driven gear make in 90 seconds?",
          18 * y,
          "Each driver turn moves " +
            2 * x +
            " teeth. The output speed is " +
            30 * y +
            " × 2/5 = " +
            12 * y +
            " rpm. Convert 90 seconds to 1.5 minutes. " +
            12 * y +
            " × 1.5",
          [12 * y, 45 * y, 8 * y],
        ],
        [
          "Load distribution",
          "Two supports share a load in the ratio 3 to 5. The more heavily loaded support carries " +
            2 * x +
            " N more than the other. If the total load increases by 25%, what is the new total in N?",
          10 * x,
          "The difference of two shares is " +
            2 * x +
            " N, so each share is " +
            x +
            " N. Eight shares give " +
            8 * x +
            " N. Multiply by five quarters. " +
            8 * x +
            " × 5 ÷ 4",
          [8 * x, 6 * x, 12 * x],
        ],
        [
          "Battery endurance",
          "A " +
            5 * x +
            " Wh battery keeps 20% in reserve. For how many minutes can it supply a constant 12 W before reaching the reserve?",
          20 * x,
          "Usable energy is " +
            4 * x +
            " Wh. Divide by 12 W for hours and multiply by 60 for minutes. " +
            4 * x +
            " × 5",
        ],
        [
          "Sampling interval",
          "A sensor records every " +
            5 * y +
            " ms. A test runs for " +
            x * y +
            " seconds, including a " +
            y +
            "00 ms pause. How many full recording intervals are active?",
          200 * x - 20,
          "Convert seconds to milliseconds and remove the pause. Divide " +
            (1000 * x - 100) * y +
            " by " +
            5 * y,
        ],
        [
          "Heat recovery",
          "A heater supplies " +
            5 * x +
            " kJ. It loses 20% before the rest is shared equally by two tanks. How many joules reach each tank?",
          2000 * x,
          "Keep four fifths, divide by two and multiply by 1,000. " +
            4 * x +
            " × 500",
        ],
        [
          "Scaled drawing",
          "On a plan at scale 1:" +
            10 * y +
            ", a panel measures " +
            x +
            " cm by 10 cm. What is its real area in square metres?",
          (x * y * y) / 10,
          "The actual sides in metres are " +
            (x * y) / 10 +
            " and " +
            y +
            ". Multiply " +
            (x * y) / 10 +
            " × " +
            y,
        ],
        [
          "Process loss",
          "A batch loses 25% of its mass in drying and 20% of the remaining mass in cutting. It ends at " +
            3 * x +
            " kg. Find its starting mass in kg.",
          5 * x,
          "The two retained fractions multiply to 3/5. Divide the final mass by three and multiply by five. " +
            x +
            " × 5",
        ],
        [
          "Production target",
          "A line completes " +
            3 * x +
            " units in 15 minutes. Speed rises by 25%. How many units can it now complete in 20 minutes at a steady rate?",
          5 * x,
          "At the old rate it would make " +
            4 * x +
            " units in 20 minutes. Multiply by 5/4. " +
            4 * x +
            " × 5 ÷ 4",
        ],
      ];

      const warm = starters
        .filter((item) => allowed.has(item[0]))
        .map((c) => {
          const q = calc(r, c),
            choices = shuffle(q.choices, r);
          return {
            ...q,
            technical: true,
            choices,
            answer: choices.indexOf(q.choices[q.answer]),
          };
        });

      const low = 5 * x + 40,
        span = 8 * y,
        start = x + 2,
        target = start + 3;
      const reverse = r(0, 1) === 1;
      const delta = reverse ? -span : span;
      const reading = calc(
        r,
        [
          "Reading a gauge",
          "A pressure gauge has a linear scale. The table gives two calibration points. What pressure in kPa corresponds to a dial reading of " +
            target +
            "?",
          low + (3 * delta) / 4,
          "The dial moves 4 divisions between calibration points. The pressure " +
            (reverse ? "falls" : "rises") +
            " by " +
            span +
            " kPa, or " +
            2 * y +
            " kPa per division. The reading is 3 divisions above " +
            start +
            ". Calculate " +
            low +
            (reverse ? " − " : " + ") +
            "3 × " +
            2 * y,
          [low + delta / 4, low + delta / 2, low + delta],
        ],
        [
          ["Dial reading", "Pressure (kPa)"],
          [String(start), String(low)],
          [String(start + 4), String(low + delta)],
        ],
      );
      const options = shuffle(reading.choices, r);
      warm.push({
        ...reading,
        technical: true,
        choices: options,
        answer: options.indexOf(reading.choices[reading.answer]),
      });
      return warm;
    }
    const x = r(3, 12),
      y = r(2, 6);
    const warm = warmups(x, y);
    if (history.length) {
      for (let j = 1; j <= 4; j++)
        warm.push(...warmups(3 + ((x - 3 + j) % 10), 2 + ((y - 2 + j) % 5)));
    }
    // The opening measures transferable numeracy in an engineering setting.
    const opening = take(warm, 4, "Easy").map((q) => ({
      ...q,
      technical: false,
    }));
    const finals = finish
      .slice(0, 2)
      .map((q) => ({ ...q, difficulty: "Very hard" }));
    const core = ranked(
      [...unique.values()].filter(
        (q) =>
          ![...opening, ...finals, ...mixed].some((t) => t.skill === q.skill),
      ),
    );
    const reasoning = ranked(
      mixed.filter((q) => q.skill !== "Inductive logic"),
    );
    const extra = {
      ...drawLogic(10, (i) => networkPuzzle(i, r(0, 499))),
      technical: false,
    };
    const challengeCount = Math.max(5, Math.ceil(core.length / 3));
    const hard = take(core.slice(-challengeCount), 2, "Hard");
    const shared = reasoningDraw(career.role, r, history, false)
      .filter((q) => !q.skill.startsWith("Probability"))
      .slice(-2);
    const medium = take(
      core.slice(0, Math.max(7, core.length - challengeCount + 2)),
      2,
      "Medium",
    );
    const band = (tech: MockQuestion[], items: MockQuestion[]) =>
      shuffle(
        [
          ...tech,
          ...items.map((q) => ({ ...q, difficulty: tech[0].difficulty })),
        ],
        r,
      );
    return [
      ...opening,
      ...band(medium, [...reasoning, shared[0]]),
      ...band(hard, [extra, shared[1]]),
      ...finals,
    ];
  }
  const broad = reasoningDraw(career.role, r, history);
  // Reserve the paired introductory exercise for a new specialist path.
  const paired = !history.length && branchFor(career.id);
  const ordered = ranked(
      (paired
        ? [rest[0], ...shuffle(rest.slice(1), r)]
        : order(shuffle(rest, r))
      ).slice(0, 2),
    ),
    reasoning = ranked(mixed);
  return [
    lead,
    ...reasoning.slice(0, 3),
    broad[0],
    ordered[0],
    ...reasoning.slice(3, 5),
    broad[1],
    broad[2],
    ...reasoning.slice(5, 7),
    reasoning[7],
    broad[3],
    ordered[ordered.length - 1],
    broad[4],
    broad[5],
    ...finish
      .filter(
        (q) => ![lead, ...rest, ...mixed].some((t) => t.skill === q.skill),
      )
      .slice(0, 3),
  ].map((q, i) => ({
    ...q,
    difficulty:
      i >= 17
        ? "Stretch"
        : ["Very easy", "Easy", "Medium", "Challenging", "Hard"][
            Math.floor(i / 4)
          ],
  }));
}
