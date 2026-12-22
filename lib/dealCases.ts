import { dossier } from "./exhibits.ts";
import type { Question } from "./types.ts";

export const deals: Question[] = [];

// Small arithmetic grammar for authored workings. Never execute strings as code.
export function calculate(input: string) {
  const tokens = input.match(/\d+(?:\.\d+)?|[()+*/^-]/g) ?? [];
  if (tokens.join("") !== input) throw Error(input);
  let pos = 0;
  function read(min = 0): number {
    const operand = tokens[pos++];
    let value = operand === "(" ? read() : Number(operand);
    if (operand === "(" && tokens[pos++] !== ")") throw Error(input);
    while (pos < tokens.length) {
      const op = tokens[pos],
        priority =
          op === "^" ? 3 : "*/".includes(op) ? 2 : "+-".includes(op) ? 1 : 0;
      if (priority <= min) break;
      pos++;
      const b = read(priority);
      value =
        op === "+"
          ? value + b
          : op === "-"
            ? value - b
            : op === "*"
              ? value * b
              : op === "/"
                ? value / b
                : value ** b;
    }
    return value;
  }
  const result = read();
  if (!Number.isFinite(result) || pos !== tokens.length) throw Error(input);
  return (Math.sign(result) * Math.round(Math.abs(result) * 100 + 1e-8)) / 100;
}
export function buildBrief(
  name: string,
  names: string,
  data: string,
  concept: string,
  tasks: string,
) {
  const { items, add, exhibits } = dossier(name, names, data);
  for (const line of tasks.trim().split("\n")) {
    const [l, text, expression, unit, hint, other, link] = line
      .trim()
      .split("|");
    if (expression.startsWith("?")) {
      add(
        +l,
        text,
        expression.slice(1).split(";"),
        unit,
        hint,
        other,
        link || concept,
      );
      continue;
    }
    const cells = new Set<string>();
    const working = expression.replace(
      /([A-L])([1-9])([a-c]?)/g,
      (_, letter, row, col) => {
        const j = col ? col.charCodeAt(0) - 96 : 1;
        cells.add(letter + row + "." + j);
        return exhibits[letter.charCodeAt(0) - 65].rows[+row][j];
      },
    );
    const result = String(calculate(working));
    const why =
      hint +
      " " +
      working
        .replaceAll("*", " × ")
        .replaceAll("/", " ÷ ")
        .replaceAll("+", " + ")
        .replaceAll("-", " − ") +
      " ≈ " +
      result +
      " " +
      unit +
      ".";
    add(
      +l,
      text,
      [result, ...(other?.split(";") ?? [])],
      why,
      [...cells].join(" "),
      hint,
      link || concept,
    );
    const q = items.at(-1)!;
    if (!other) {
      delete q.choices;
      q.unit = unit;
    } else {
      q.text += " (" + unit + ", round to two decimals if needed.)";
    }
  }
  return items;
}
function brief(...args:Parameters<typeof buildBrief>){deals.push(...buildBrief(...args));}

brief(
  "Harbour Lane · Acquisition shortlist",
  "Briar|Kite|Vale",
  `
Last year|Sales (£m):160 240 125|EBITDA (£m):24 30 25
Current year|Sales (£m):200 270 150|EBITDA (£m):32 36 27
Offers for operations|Enterprise value (£m):256 324 243
Closing balances|Debt (£m):81 140 72|Excess cash (£m):15 23 18
Share register|Shares (millions):20 18 12|Unaffected price (£):8 10 14
Forecast cost savings|Annual (£m):5 9 4|One-off costs (£m):12 27 6
Current year |Depreciation (£m):8 10 7|Amortisation (£m):2 6 3
Cash investment this year|Capex (£m):17 16 12|Working capital increase (£m):4 7 2
Financing proposal|New debt (£m):110 180 120|Annual interest (%):6 5 7
Tax assumptions|Rate (%):25 20 30`,
  "ev",
  `
0|What multiple of current EBITDA does the Briar bid imply?|C1/B1b|times|Divide the value of operations by earnings for the same business.|6;10.67;1.28
1|How much would Kite shareholders receive if debt and surplus cash are the only adjustments?|C2-D2+D2b|£m|Pay financial debt from enterprise value and add surplus cash.|184;161;441
1|What premium over the undisturbed share price is implicit in the Vale bid, assuming only debt and surplus cash adjustments?|100*((C3-D3+D3b)/(E3*E3b)-1)|%|Compare the offer for equity to the market value of all shares before the bid.|44.64;112.5;21.43
2|How much higher is the bid per share for Kite than for Briar after the two balance sheet adjustments?|(C2-D2+D2b)/E2-(C1-D1+D1b)/E1|£|Bridge each offer separately and use each company’s own share count.|0.85;5.2;1.5
1|What was Vale’s EBITDA margin last year?|100*A3b/A3|%|Use last year’s earnings and sales together.|18;16.67;25|ebitda
2|How many percentage points has the combined EBITDA margin of all three businesses changed by since last year? Give a signed change.|100*((B1b+B2b+B3b)/(B1+B2+B3)-(A1b+A2b+A3b)/(A1+A2+A3))|percentage points|For each year divide pooled earnings by pooled sales before subtracting.||weighted
1|How much of the extra revenue at Briar became additional EBITDA?|100*(B1b-A1b)/(B1-A1)|%|Divide the change in earnings by incremental revenue. A margin on total sales uses a different base.|16;25;33.33|ebitda
1|What is the price of Kite’s operations per pound of annual EBITDA after full recurring savings, before one-off costs?|C2/(B2b+F2)|times|Add the recurring saving once to earnings. Keep integration costs separate.|9;12;18|ebitda
1|How long would Vale take to recover its integration outlay from constant savings, ignoring tax and discounting?|F3b/F3|years|Count only the one-off cost in the numerator.|0.67;2;6
2|If savings start immediately and stay flat for three years, which deal yields the largest undiscounted net saving after one-off costs? Trust only the forecast figures.|?Vale;Kite;Briar;All tied|Briar yields 3 × 5 − 12 = £3m, Kite yields zero and Vale yields £6m. The largest annual figure carries the largest upfront cost.|F|Compare cumulative savings less the initial outlay.
1|Assume no other operating adjustments. How much operating profit did Briar earn this year?|B1b-G1-G1b|£m|Deduct both charges from EBITDA.|24;42;30|ebitda
2|What multiple of current EBIT is being offered for Kite if depreciation and amortisation are the only EBITDA adjustments?|C2/(B2b-G2-G2b)|times|Compute earnings after both asset expenses before dividing.|9;12.46;10.8|ebitda
2|Estimate Vale’s current free cash flow to the firm. Tax operating profit, add back both non-cash charges and deduct investment. Assume no other adjustments.|(B3b-G3-G3b)*(1-J3/100)+G3+G3b-H3-H3b|£m|Calculate operating profit after tax. Reverse non-cash expenses only after tax.||cash
1|What proportion of this year’s combined sales came from targets with current EBITDA margins of at least 16%?|100*(B1+B3)/(B1+B2+B3)|%|Test each margin first. Briar is exactly on the cut-off and Kite falls below it.||weighted
2|The buyer replaces all old borrowings. What is the combined annual cash interest bill on the three new loans?|I1*I1b/100+I2*I2b/100+I3*I3b/100|£m|Apply each coupon to its own principal. Ignore debt that is being replaced.|19.6;24.6;27
2|What is the annual after-tax cost in pounds millions of the proposed Kite borrowing with full immediate interest deductibility?|I2*I2b/100*(1-J2/100)|£m|Start with new interest and subtract the tax relief on that interest.|9;1.8;7
2|For Vale, how many times could current operating profit cover new loan interest with full savings? Ignore one-off costs.|(B3b-G3-G3b+F3)/(I3*I3b/100)|times|Remove depreciation and amortisation, add recurring savings and divide by the new interest expense.||ebitda
1|What percentage of total proposed borrowing goes to the target with the smallest current turnover?|100*I3/(I1+I2+I3)|%|Identify Vale by sales, then switch to the borrowing proposals.||weighted
2|What extra equity cheque would the buyer need if lenders capped Briar’s new debt at three times current standalone EBITDA and the purchase price stayed fixed?|I1-3*B1b|£m|Replace each pound of lost financing with one pound of equity.|29;96;38|lbo
1|Assuming all its excess cash can be used, what is Kite’s current net debt as a multiple of current EBITDA?|(D2-D2b)/B2b|times|Use existing debt net of surplus cash. Future borrowing has not yet occurred.|3.89;5;3.9
2|Suppose Vale’s excess cash must instead stay in the business. By how much would the equity offer per share fall at fixed enterprise value?|D3b/E3|£|Removing the cash addition reduces the total equity offer by the amount reclassified.|6;4.5;2
1|How large would the Briar enterprise offer need to be to pay its owners exactly £10 per share?|10*E1+D1-D1b|£m|Reverse the equity bridge by adding net debt to the target equity value.|200;134;281
2|Briar’s standalone EBITDA falls 15% before completion. If the enterprise bid multiple stays fixed and net debt is unchanged, what percentage of the original equity offer is lost?|100*C1*0.15/(C1-D1+D1b)|%|The enterprise loss passes fully to equity. Use the original equity cheque as the base.
1|What is the difference between the largest and smallest absolute increases in sales this year?|B1-A1-(B3-A3)|£m|Compute all increases first. Kite’s £30m sits between Briar and Vale.|10;5;35
2|Without savings, how much higher is combined current EBITDA than the sum of all three companies’ current cash investments including extra working capital?|B1b+B2b+B3b-H1-H1b-H2-H2b-H3-H3b|£m|Deduct both cash uses at each business. The remainder is still before interest and tax.||cash
2|If the Kite purchase uses the new loan and sponsor equity only, what proportion of total uses is equity? Include integration costs in uses and assume a cash-free, debt-free deal.|100*(C2+F2b-I2)/(C2+F2b)|%|Equity funds the gap between total uses and borrowing. Financing percentages must sum to 100%.||lbo
1|How much of the total proposed one-off spend relates to companies with current revenue above £175m?|100*(F1b+F2b)/(F1b+F2b+F3b)|%|Filter by sales before comparing integration costs.||weighted
2|If the Vale target delivers only half its annual savings in year one and pays all one-off costs then, what is its first-year operating profit after these items? Hold current operations constant.|B3b-G3-G3b+F3/2-F3b|£m|Begin after asset expenses, recognise half the savings and charge the full cost.|15;19;23|ebitda
1|Which business would have the most cash available after repaying loans contractually due next month?|?Cannot tell;Briar;Kite;Vale|Only excess cash and total borrowing are shown. Cash on hand, maturity schedules and intervening flows are missing.|D|Check whether the balances identify near-term maturities.|cash
2|At the bid price, which of the three purchases would increase the buyer’s earnings per share most in year one?|?Insufficient data;Briar;Kite;Vale|The buyer’s earnings, shares, financing mix and acquisition accounting are missing. Even a high synergy forecast cannot establish earnings per share.|B F I|List the combined earnings and share count inputs.|eps
`,
);
brief(
  "Fen Cross · Quarterly fund review",
  "Growth|Income|Index",
  `
Quarter opening|Assets (£m):180 320 500
Quarter cash flows|Subscriptions (£m):27 16 75|Withdrawals (£m):12 28 35
Performance before fees|Investment gain (£m):9 4 25
Fee base|Monthly average assets (£m):192 316 535|Annual fee (%):1.5 1 0.4
Quarter end participants|Direct:2400 4000 8500|Advised:1600 1000 1500
Quarter end portfolio|UK shares (%):55 30 65|Bonds (%):15 55 10|Other (%):30 15 25
Benchmark|Quarter return (%):4 2 5|Fund time-weighted return after fees (%):5 1 4.5`,
  "weighted",
  `
1|What was the combined external net inflow across the funds during the quarter?|B1+B2+B3-B1b-B2b-B3b|£m|Deduct all withdrawals from subscriptions. Gains are internal performance.|118;75;111
2|What was the Growth fund’s closing value? Charge one quarter of the annual rate on average assets. Assume no unlisted changes.|A1+B1-B1b+C1-D1*D1b/400|£m|Roll the opening stock forward and deduct the fee on the average, not the closing value.|204;203.33;201.12
1|What annual fee in basis points separates the most and least expensive mandates by rate?|(D1b-D3b)*100|basis points|A percentage point contains 100 basis points.|1.1;11;150|bps
2|Compare the Index and Income funds. How much more did the costlier fund by cash amount charge over the quarter? Use average assets and one quarter of each annual rate.|(D2*D2b-D3*D3b)/400|£m|The lower annual rate applies to the larger base. Compare cash fees before taking the difference.
1|What percentage of the closing Income investor base used advice?|100*E2b/(E2+E2b)|%|Include both channels in the denominator.|25;80;12.5
2|What fraction of closing participants across all mandates used the direct channel, as a percentage? Assume nobody holds two funds.|100*(E1+E2+E3)/(E1+E2+E3+E1b+E2b+E3b)|%|Combine investor counts before calculating the share.
2|Estimate the Index fund’s closing bond exposure in £m before deducting this quarter’s fee. Apply the reported closing weights to pre-fee assets and assume no other movements.|(A3+B3-B3b+C3)*F3b/100|£m|Add the investment gain and both signed flows before allocating to bonds.|50;54;141.25
1|How much of the opening asset base belonged to mandates that subsequently lagged their own benchmarks?|100*(A2+A3)/(A1+A2+A3)|%|Income and Index underperformed. Weight them by opening capital.|66.67;50;32
2|An allocator held 20% Growth, 30% Income and the rest Index at the start with no rebalancing or cash flows. By how many percentage points did the blended portfolio beat its matching blend of benchmarks? Give a signed result.|0.2*(G1b-G1)+0.3*(G2b-G2)+0.5*(G3b-G3)|percentage points|Weight the three active returns with the same starting weights.|0.35;-0.5;0.2|alpha
1|Which mandate received the largest average deposit per new investor?|?Cannot determine;Growth;Income;Index|Subscriptions can include top-ups. Neither the number of new investors nor their deposits are reported.|B E|Separate a closing count from new participants.
`,
);

brief(
  "Orchard Mutual · SME banking",
  "Leeds|Bath|Perth",
  `
January opening|Active firms:12000 6500 9500
January client changes|New firms:810 470 520|Opening firms lost:360 260 190
Branch network|Offices:8 4 5|Advisers:26 15 20
February applications|Received:920 630 740|Approved:644 504 481
Approved lines in February|Mean limit (£k):42 36 48|Drawn (% of value):75 60 80
Annual rates on drawings|Customer (%):7 8 6.5|Funding (%):4 5.5 4.5
February survey, multiple choices|Responses:500 350 450|Fast service (%):68 72 60|Pricing (%):54 48 74`,
  "weighted",
  `
1|With no other movements, how many active firms did Bath serve at the end of January?|A2+B2-B2b|firms|Add new clients and remove departing clients once.|6970;6240;7230
2|What percentage of the opening client base was retained across the network during January?|100*(1-(B1b+B2b+B3b)/(A1+A2+A3))|%|New firms never entered the opening cohort.|3.0;97.67;103.54
1|Which team experienced the highest January churn rate among opening firms?|?Bath;Perth;Leeds;All equal|Losses divided by opening firms give 3% in Leeds, 4% in Bath and 2% in Perth. Leeds lost the largest headcount but had the largest base.|A B|Rank rates using opening populations.
2|Each adviser can cover 470 active firms. Assuming staff cannot transfer and no other movements, how many new advisers does the whole network need after January?|?2;3;4;1|The three closing counts are 12,450, 6,710 and 9,830. Divide each by 470 and round up to 27, 15 and 21. Leeds and Perth each need one more.|A B C|Round up locally before summing shortfalls.
1|What is the average number of February approvals per office in the region with the highest approval rate?|D2b/C2|approvals|Bath approves 80%, against 70% and 65%. Divide Bath approvals by its office count.
2|How much of the approved credit in Leeds was still undrawn? Give the value in millions.|D1b*E1*(1-E1b/100)/1000|£m|Use approved applications and the unused fraction. Convert thousands to millions.|20.29;9.66;27.05|units
2|Ignoring defaults and fees, what is Perth’s annual interest income less funding cost on its February cohort? Assume drawings stay unchanged.|D3b*E3*E3b*(F3-F3b)/10000|£k|Apply the interest spread to the amount drawn, not the full commitment.
2|What is the mean credit limit across all approved applications in February?|(D1b*E1+D2b*E2+D3b*E3)/(D1b+D2b+D3b)|£k|Weight by approvals, excluding rejected applications.
1|In which region is the absolute gap between the two survey percentages greatest, and by how much?|?Bath, 24 points;Leeds, 14 points;Perth, 14 points;Bath, 50 points|Subtract the smaller percentage from the larger one in each region. Relative uplift in Bath is 50% but the gap is 24 points.|G|Use percentage points rather than relative changes.|bps
2|What is the minimum number of Leeds respondents who must have selected both service and pricing?|G1*(G1b+G1c-100)/100|respondents|Each tick above one per person forces an overlap. More overlap is possible if some people picked neither.|270;340;220|probability
`,
);

brief(
  "Tern Yards · Warehouse investments",
  "Avon|Mersey|Tyne",
  `
Property schedule|Floor space (m²):8000 12500 9600|Occupied (%):90 80 75
Annual letting terms|Rent (£ per occupied m²):85 72 95
Asking price|£m:8 9 7.5
Annual costs|Service (£k):82 125 64|Insurance (£k):30 45 40
Refurbishment|Upfront (£k):480 700 360|Annual saving (£k):80 100 72
Solar forecast|Output (MWh):250 400 320|On-site use (%):80 65 75
Tariffs|Avoided cost (£ per MWh):180 175 190|Export price (£ per MWh):65 55 60`,
  "cash",
  `
1|What is the asking price per square metre for the largest warehouse by floor space?|C2*1000000/A2|£ per m²|Identify Mersey by total floor space. Convert its price to pounds first.|900;1000;781.25|units
2|Which site earns the most annual rent before costs and what is the amount?|?Mersey £720k;Tyne £684k;Avon £612k;Mersey £900k|Multiply area by occupancy and rent. Avon and Tyne each let 7,200 m². Mersey lets 10,000 m² at £72. Full occupancy would overstate income.|A B|Check the occupied portion before comparing rents.
2|Calculate Tyne’s net rental yield before refurbishment, deducting service and insurance only.|100*(A3*A3b*B3/100000-D3-D3b)/(C3*1000)|%|Use rental income after running costs divided by the asking price in the same units.
1|What is the simple payback period on the site with the lowest upfront refurbishment cost?|E3/E3b|years|Find the smallest investment, then divide that outlay by its annual saving.|6;7;0.2
2|If Avon spends the refurbishment amount on day one, what net cash does letting produce over the first year after both running costs, upfront spend and a full year of savings?|A1*A1b*B1/100000-D1-D1b-E1+E1b|£k|Convert rent to thousands before deducting costs. Include the saving once.
1|How many MWh are exported in total if all unused generation is sold?|F1*(1-F1b/100)+F2*(1-F2b/100)+F3*(1-F3b/100)|MWh|Apply each unused share to local output.|700;970;290|weighted
2|What annual benefit does Mersey obtain from both avoided purchases and export receipts?|F2*(F2b*G2+(100-F2b)*G2b)/100|£|Price each unit once, depending on where it goes.|70000;45500;22000|weighted
2|A buyer requires at least 78% occupancy and a refurbishment payback no longer than six years. How much floor space would the qualifying purchase add?|?8,000 m²;12,500 m²;9,600 m²;17,600 m²|Tyne fails occupancy. Mersey needs seven years to recover the cost. Only Avon meets both tests, including the six-year boundary.|A E|Apply both filters before reading total area.
1|How much more rent would Tyne collect each year if its occupancy matched Avon’s, holding its own rate constant?|A3*(A1b-A3b)*B3/100|£|Price just the newly occupied floor space.
1|Can the change in the market value of Avon since last December be measured?|?No, the two market values are missing;Yes, from refurbishment cost;Yes, from rent;Yes, from the asking price|A current asking price is neither an earlier valuation nor proof of a current sale value. No historical comparable is given.|C|Check whether both dates have comparable values.
`,
);
