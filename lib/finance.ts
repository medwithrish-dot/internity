import { calculate } from "./dealCases.ts";
import type { Question } from "./types.ts";
export const finance: Question[] = [];
// One stable family and ordinal per authored exercise. Append only within a family.
function set(
  id: string,
  skill: string,
  concept: string,
  source: string,
  cat = 7,
) {
  source
    .trim()
    .split("\n")
    .forEach((line, i) => {
      const [level, text, expression, unit, hint, topic] = line.split("|");
      const key = String(calculate(expression));
      const work = expression
        .replaceAll("*", " × ")
        .replaceAll("/", " ÷ ")
        .replaceAll("+", " + ")
        .replaceAll("-", " − ");
      finance.push({
        id: "fin-" + id + "-" + (i + 1),
        cat,
        skill: "IB · " + skill,
        level: +level,
        concept: topic || concept,
        text,
        key,
        unit,
        hint,
        why: hint + " " + work + " ≈ " + key + " " + unit + ".",
        ratingReason: [
          "One direct calculation",
          "Select the correct base or link two operations",
          "Reconcile multiple quantities or reverse the calculation",
        ][+level],
      });
    });
}
set(
  "operating",
  "Earnings and margins",
  "ebitda",
  `
0|A bakery has £900k turnover and £540k cost of sales. Find gross profit.|900-540|£k|Deduct costs directly attributable to sales.
1|A wholesaler reports £72m gross profit on a 30% gross margin. How much went to cost of sales?|72/0.3-72|£m|Recover revenue before deducting gross profit.
1|A retailer marks a £60 item up by 50%. What is gross profit as a percentage of the selling price?|100*0.5/1.5|%|Markup uses cost. Margin uses the higher selling price.
0|What is operating profit on sales of £480m at a 12.5% operating margin?|480*0.125|£m|Multiply revenue by the operating margin.
1|A parts maker earns £80m before interest and tax. Equipment depreciation is £9m and licence amortisation is £4m. Calculate EBITDA.|80+9+4|£m|Reverse each asset charge once.
1|An events group reports adjusted EBITDA of £42m after adding back £6m of recurring promotion and £2m of exceptional closure costs. What figure retains promotion expense only out of these two adjustments?|42-6|£m|Reverse the disputed add-back only.
2|A company shows net income of £36m, a 25% tax rate on pre-tax earnings, £6m net interest cost and £11m asset charges. Rebuild EBITDA with no other adjustments.|36/0.75+6+11|£m|Gross up income for tax before adding interest and asset charges.
1|A manufacturer’s operating profit is £48m. It earns £2m deposit interest and pays £9m loan interest. Find pre-tax profit with no other income.|48+2-9|£m|Add interest received and deduct interest paid.
1|A software vendor invoices £72k on 1 October for twelve months of evenly delivered service. How much revenue belongs in the year ending 31 December?|72*3/12|£k|Recognise three months regardless of billing date.|statements
1|A producer sells 35,000 units at £16 each. Unit variable cost is £9 and fixed costs are £180k. What operating profit remains?|35000*(16-9)/1000-180|£k|Calculate contribution in thousands before taking fixed costs off.
1|A depot incurs £252k fixed costs and earns £14 contribution per parcel. How many parcels break even?|252000/14|parcels|At break-even total contribution covers fixed costs exactly.
2|A gym sells 2,400 annual passes with £45 variable cost each. Fixed overhead is £96k. Which annual price delivers a 20% operating margin?|(45+96000/2400)/0.8|£ per pass|Recover cost per pass. Cost must be 80% of revenue.
1|A retailer loses 8% of volume while increasing prices by 10%. What is the signed percentage change in sales at constant mix?|100*(0.92*1.1-1)|%|Compound the two changes. Adding them ignores their interaction.
2|Revenue grows from £250m to £300m. EBITDA margin slides from 18% to 16%. Find the percentage growth in EBITDA.|100*(300*0.16/(250*0.18)-1)|%|Calculate earnings in each period before comparing levels.
1|At unchanged sales of £82m, what extra annual profit does a 75 basis point margin gain produce?|82000*75/10000|£k|Convert the margin gain to a decimal and sales to thousands.|bps
2|Product A earns a 40% gross margin on £30m of sales. What margin must B earn on £70m for a 26% group margin?|100*(100*0.26-30*0.4)/70|%|Deduct A’s profit from required group profit and divide by B’s sales.|weighted
2|At a factory, variable costs consume 60% of sales and fixed costs are £9m. How much must sales increase from £30m to double operating profit?|100*((2*(30*0.4-9)+9)/0.4/30-1)|%|Double current profit, restore fixed costs and divide by the contribution margin.
1|Annual tax expense is £17m and net profit is £51m. With no other charges below tax, what effective tax rate is implied?|100*17/(17+51)|%|The denominator is pre-tax profit.
2|A UK distributor imports €3m of goods at €1.20 per pound and sells them for £4m. What gross margin does it earn?|100*(4-3/1.2)/4|%|Divide euros by euros per pound before calculating profit.
2|A target reports $15m EBITDA on £80m equivalent revenue. Translate at $1.25 per pound. What extra sterling EBITDA is needed for an 18% margin?|80*0.18-15/1.25|£m|Compare sterling earnings required with translated current earnings.
`,
);
set(
  "cash",
  "Cash and working capital",
  "cash",
  `
0|A client pays £37k towards an outstanding £90k invoice. What receivable remains?|90-37|£k|Collection reduces the unpaid balance.
1|Credit sales reach £450k while receivables move from £70k to £92k. With no write-offs, how much cash did customers pay?|450+70-92|£k|Collect sales plus opening debtors less what is still owed.
2|A business collects £820k and writes off £14k of customer debt. Receivables rise by £36k. Reconstruct credit sales with no other movements.|820+14+36|£k|Replace all amounts collected or written off, then fund the increase.
1|A shop sells goods costing £165k. Opening inventory is £42k and closing stock £55k. Find purchases assuming no losses.|165+55-42|£k|Replace stock sold and add the net stock build.
2|Cost of sales is £88m. Stock rises by £7m and supplier payables rise by £4m. What was paid to suppliers with no other changes?|88+7-4|£m|Purchases cover sales and stock building. Supplier credit defers some payments.
1|Inventory rises £14m, receivables fall £9m and supplier credit falls £6m. What is the signed change in operating working capital?|14-9+6|£m|Deduct a signed change in payables. Less credit increases funding needs.
1|A publisher receives £120k of annual subscription fees up front in July. At 30 September three months have been delivered evenly. How much is still deferred?|120*9/12|£k|Only the unearned portion remains a liability.|statements
1|Opening deferred revenue is £27m and closing deferred revenue £35m. All customer payments are in advance. Revenue recognised is £110m. Find customer receipts.|110+35-27|£m|Cash receipts exceed recognised revenue by the growth in advances.
1|A team records £480k wage expense. Accrued wages grow from £12k to £19k. Find cash paid for wages.|480+12-19|£k|The increase in unpaid wages reduces this period’s cash outflow.
1|Rent paid is £82k and prepaid rent rises by £9k. What rent expense hits earnings with no accruals?|82-9|£k|The unused portion remains an asset.
1|A firm reports £54m profit after tax, £13m depreciation and £8m higher working capital. Find operating cash flow with no other adjustments.|54+13-8|£m|Add back the non-cash charge and deduct cash tied up in operations.
2|Operating cash flow is £69m after a £7m release of working capital and £12m depreciation add-back. Capex was £10m. Find net income assuming no other adjustments.|69-7-12|£m|Undo the two operating adjustments. Capital purchases are investing flows.
0|A contractor spends £34k on tools from £82k operating cash flow. What free cash remains after capex?|82-34|£k|Subtract cash investment from cash generated.
2|EBIT is £75m. Tax is 24%, depreciation £16m and capex £28m. Working capital falls £5m. Find free cash flow to the firm.|75*0.76+16-28+5|£m|Start with after-tax operating profit. A working capital release supplies cash.|dcf
2|A company generates £64m unlevered free cash flow. It pays £8m interest deductible at 25%, raises £22m of debt and repays £31m. Find equity cash flow.|64-8*0.75+22-31|£m|Deduct after-tax interest and include net borrowing.|dcf
1|Credit revenue runs at £73m a year, evenly over 365 days. How much cash is released by reducing debtor days from 48 to 39?|73*(48-39)/365|£m|Multiply daily sales by the fall in collection days.
1|A stockroom holds £15m average inventory against £90m annual cost of sales. Find inventory days on a 365-day basis.|365*15/90|days|Use cost of sales to match inventory measured at cost.
1|Inventory turns every 52 days, customers settle in 29 days and suppliers allow 46 days. Find the cash conversion cycle.|52+29-46|days|Supplier terms shorten the period that needs funding.
2|Average payables are £8m, annual purchases £73m and the cash cycle is 55 days. With inventory days of 63, find collection days on a 365-day basis.|55+365*8/73-63|days|First recover supplier days and then rearrange the cash cycle.
2|A seasonal business begins with £13m cash. A £17m outflow precedes a £9m receipt. How large a temporary facility keeps cash at or above £3m throughout?|17+3-13|£m|Use the lowest balance before the late receipt.
`,
);
set(
  "balance",
  "Three statements",
  "statements",
  `
0|Assets are £310m and liabilities £219m. What book equity balances the accounts?|310-219|£m|Equity is the residual claim.
1|Opening retained earnings are £66m. Net profit is £14m and dividends £5m. What is the closing balance with no other movements?|66+14-5|£m|Retain profit after shareholder distributions.
1|Equity rises from £120m to £158m. The company issues shares for £25m and pays £4m dividends. Infer earnings ignoring all other movements.|158-120-25+4|£m|Remove new capital and reverse the distribution.
1|Cash of £11m, receivables of £27m and stock of £18m are the only current assets. What is the quick ratio against £25m current liabilities?|(11+27)/25|times|Exclude stock from the liquid numerator.
2|Current assets are £72m against £48m current liabilities. How much short-term debt must be paid in cash to reach a current ratio of 1.8? Assume sufficient cash.|(1.8*48-72)/(1.8-1)|£m|Paying debt reduces numerator and denominator equally. Solve for the payment.
1|A £90m machine has a £10m scrap value and eight years of use. What is its annual straight-line charge?|(90-10)/8|£m|Spread only the depreciable amount.|depreciation
1|A machine costing £120k with no residual value starts a five-year life on 1 April. Find its carrying amount at 31 December after monthly straight-line depreciation.|120-120/5*9/12|£k|Deduct only nine months of the annual charge.|depreciation
2|Net equipment starts at £87m and ends at £99m. Depreciation was £14m and assets with £8m book value were sold for £11m. Find additions with no other changes.|99-87+14+8|£m|Use the carrying amount removed on disposal. Proceeds include a gain.|depreciation
1|A truck originally costing £60k has accumulated depreciation of £44k. Sale proceeds are £21k. Find the signed disposal gain.|21-(60-44)|£k|Compare the selling price with carrying value.
2|Profit includes a £7m machinery disposal gain. Cash proceeds were £24m. What signed adjustment removes this gain from operating cash under the indirect method?|0-7|£m|Reverse the gain. Show the full proceeds under investing.
1|A licence with a six-year finite life costs £48m. After two full years at straight-line rates it is written down to £25m. Find the impairment charge.|48-2*48/6-25|£m|Take amortisation first, then compare book value with the recoverable amount.|depreciation
1|An extra £15m depreciation expense is immediately deductible at 28%. By how much does net income fall for a profitable firm?|15*(1-0.28)|£m|Deduct the tax saving from the expense.
1|An £18m non-cash write-down has no tax effect. By how much does indirect operating cash flow change, all else equal?|18-18|£m|The profit reduction is offset by the non-cash add-back.
1|A £25m loan arrives in cash. £9m is used immediately to buy equipment. What is the net change in total assets ignoring fees?|25-9+9|£m|The purchase swaps cash for equipment. Borrowing increases assets.
1|A company raises £60m of debt and pays a £42m dividend. Find the signed change in net debt, ignoring tax and fees.|60-(60-42)|£m|The drawdown adds matching cash and borrowing. The distribution uses cash.|ev
2|A company records a £50m credit sale using £30m existing stock and pays 25% tax on the profit immediately. The customer pays next period. Find the signed operating cash flow from these events.|0-(50-30)*0.25|£m|The stock was already paid for and no customer cash arrives. Tax is the only current payment.
2|A profitable company recognises £12m book depreciation but £20m tax depreciation. At 25% tax, how much new deferred tax liability arises from this temporary difference?|0.25*(20-12)|£m|The faster deduction lowers tax now and reverses later.
1|A business has £20m pre-tax income including a £2m non-deductible fine. With a 25% rate and no other differences, find current tax.|(20+2)*0.25|£m|Add back the disallowed expense before applying tax.
2|Opening cash was £18m and closing cash £27m. Financing contributed £16m, investing used £22m and currency translation reduced cash by £2m. Reconstruct operating cash flow.|27-18-16+22+2|£m|Reconcile the cash movement including translation outside the three flow categories.
2|A loss of £15m reduces equity. Liabilities fall £7m while owners contribute £5m. With no other movements, find the signed change in total assets.|5-15-7|£m|Combine the changes on both sides of the funding structure.
`,
);
set(
  "bridge",
  "Enterprise and equity value",
  "ev",
  `
0|A quoted company has 35m ordinary shares trading at 240p. Find its market capitalisation in pounds millions.|35*240/100|£m|Convert pence to pounds before multiplying.|share
1|Operations are worth £520m. Debt is £160m and excess cash £38m. What equity value remains with no other adjustments?|520-160+38|£m|Subtract net debt.
1|An equity offer of £86m includes a company with £22m loans and £29m surplus cash. Calculate the implied value of operations.|86+22-29|£m|Net cash makes enterprise value lower than equity value.
2|Consolidated earnings include a fully consolidated subsidiary. Parent equity is £245m, group net debt £65m, preferred claims £12m and outside shareholders’ interest £19m. Find enterprise value.|245+65+12+19|£m|Match consolidated earnings by including the outside interest and other claims.
2|A bidder values core operations at £430m. Add a non-operating investment worth £38m and excess cash £15m. Loans total £96m and an agreed pension adjustment reduces value by £11m. What goes to equity?|430+38+15-96-11|£m|Add assets excluded from operations and deduct senior claims.
1|A microcap has equity worth £19m and no borrowing. It holds £32m excess cash. Find signed enterprise value.|19-32|£m|Excess cash can exceed the quoted equity value.
2|£88m of cash includes £16m needed to run the business and £12m pledged as collateral, with no overlap. Debt is £92m. Find adjusted net debt if only unrestricted surplus cash offsets loans.|92-(88-16-12)|£m|Remove both restricted portions before offsetting cash.
1|Equity is £270m and enterprise value £315m. Debt totals £74m. Infer excess cash assuming no other adjustments.|270+74-315|£m|Rearrange the enterprise bridge.
1|At unchanged operating value, how much does equity value change after a £15m special cash dividend with debt fixed? Give a signed amount.|0-15|£m|The distribution removes cash from the equity bridge.
1|A company borrows £43m and keeps the full proceeds as surplus cash. What is the immediate change in enterprise value at constant market capitalisation?|43-43|£m|The extra cash offsets the new claim.
2|A company worth £360m to shareholders repurchases £60m of shares at £6 each. There were 60m shares and operating value is constant. Find post-buyback equity value per share.|(360-60)/(60-60/6)|£|Deduct the cash and retire the purchased shares.|share
2|20m options have a £4 strike and the stock trades at £10. Use all assumed exercise proceeds to buy stock at market. How many incremental diluted shares arise?|20-20*4/10|million shares|Subtract the shares the exercise proceeds could repurchase.|share
2|A company has 50m shares at £8 plus 5m options struck at £3 and 3m at £11. Apply the treasury stock method. Calculate diluted equity value.|50*8+5*(8-3)|£m|Only in-the-money awards add intrinsic value. Ignore the £11 options.|share
1|A £36m convertible would turn into 4m shares. At what share price is conversion value equal to face value?|36/4|£|Divide principal by shares obtainable.|share
2|A target has 80m basic shares and £60m straight debt. A £30m convertible converts into 6m shares at closing. The offer is £7 a share. Find enterprise value with no cash.|(80+6)*7+60|£m|Count converted shares and remove converted borrowing to avoid double counting.
2|A holding company owns 70% of a business worth £260m on an equity basis, plus a £54m property. Parent-only net debt is £41m. Find look-through equity value.|260*0.7+54-41|£m|Apply ownership to subsidiary equity before deducting parent obligations.
1|A listed investment vehicle trades at £96m against net asset value of £120m. What percentage discount does this represent?|100*(120-96)/120|%|Measure the discount relative to asset value.
2|A business has £45m EBITDA after deducting £8m annual rent. Peers capitalise rent. At 6× pre-rent EBITDA, what equity value follows with £36m lease liabilities and £50m other net debt?|6*(45+8)-36-50|£m|Match the pre-rent multiple with a bridge that includes leases.
2|The buyer pays £135m equity and refinances £52m debt. It receives £19m usable cash and pays £6m legal fees. Find implied enterprise value excluding fees.|135+52-19|£m|Transaction expenses are separate uses of funds.
2|A deal fixes enterprise value at £200m. Net debt rises from £38m at signing to £46m at closing and the buyer also deducts a £3m working capital shortfall. What final equity payment is due?|200-46-3|£m|Use the completion balance and apply the shortfall once.
`,
);
set(
  "multiples",
  "Comparable companies",
  "ev",
  `
0|A listed peer has £630m enterprise value and £70m EBITDA. Find its EV to EBITDA multiple.|630/70|times|Use a measure before interest with enterprise value.
1|Peers trade at 2.4 times sales. The target sells £180m a year and has £58m net debt. Find implied equity value.|180*2.4-58|£m|Value the business on sales, then bridge to shareholders.
1|An insurer earns £1.60 per share and trades at £20. What is the price to earnings multiple?|20/1.6|times|Use per-share figures on both sides.|eps
1|A bank has £810m common equity on its balance sheet and 450m shares at £2.16. Find price to book.|450*2.16/810|times|Compare market equity with the corresponding book equity.|share
1|A company trades at 18 times earnings and expects 12% annual earnings growth. What PEG ratio follows using growth in whole percentage points?|18/12|times|Divide the earnings multiple by 12 rather than 0.12.|eps
2|Net profit is £42m after £8m interest and a 30% effective tax rate. At 8 times EBIT, what are operations worth with no non-operating income?|8*(42/0.7+8)|£m|Reverse tax first and then add back interest.
2|Four relevant deals closed at 7, 9, 10 and 20 times EBITDA. Apply the median to £32m EBITDA and subtract £51m net debt. What equity value results?|(9+10)/2*32-51|£m|Use the middle two observations to reduce the effect of the outlier.
1|Transaction multiples imply £360m and quoted peers imply £250m for the same operations. What premium do the transactions imply over trading value?|100*(360/250-1)|%|Divide the gap by the public market estimate.
2|A target generates £60m recurring revenue at 80% gross margin. Peers trade at 5 times gross profit. What sales multiple is equivalent?|5*0.8|times|Express gross profit as a fraction of revenue before multiplying.
2|A division earns £32m EBITDA at 9 times, another earns £15m at 6 times. Central costs are valued at 7 times their £4m annual run rate. What sum-of-parts enterprise value results?|32*9+15*6-4*7|£m|Value each division separately and deduct capitalised overhead.
1|The value of operations is fixed at £540m. EBITDA grows from £45m to £60m. How many turns does the multiple fall by?|540/45-540/60|turns|Calculate both ratios at the same enterprise value.
2|Research values next year’s profit at 15 times. Sales are forecast at £240m with a 9% net margin. What fair price per share follows for 36m shares?|240*0.09*15/36|£|Apply the earnings multiple to net income before dividing by shares.|eps
2|A peer reports £25m EBITDA including a £3m disposal gain and £2m closure charge. What EV multiple does a £192m bid represent after removing both items?|192/(25-3+2)|times|Strip out the gain and reverse the expense.|ebitda
1|A valuation of £88m is based on eight times sustainable earnings. What excess does reported EBITDA of £14m contain over the sustainable base?|14-88/8|£m|Recover the implied sustainable earnings first.|ebitda
2|Two firms have £190m and £330m enterprise values and £20m and £55m EBITDA. What combined multiple would buy both at once?|(190+330)/(20+55)|times|Aggregate the numerators and denominators rather than averaging the multiples.|weighted
1|A firm trades at 20 times earnings. What annual earnings yield does the share price imply?|100/20|%|Invert price to earnings and express the result as a percentage.|eps
2|A £600m enterprise valuation equals 3 times sales and 12 times EBITDA. What EBITDA margin is implicit?|100*(600/12)/(600/3)|%|Recover both operating measures from the common numerator.|ebitda
1|A company is worth £80m for a 40% ordinary stake with no control premium. What is the implied price for the other 60%?|80*0.6/0.4|£m|Scale the price in proportion to ownership.|share
2|A 60% stake costs £144m including a 20% control premium over pro rata trading value. Find the implied unaffected market capitalisation.|144/1.2/0.6|£m|Remove the premium before grossing up the ownership fraction.|share
1|A share trades at 30% below an analyst’s £50 estimate. By what percentage must the current price rise to reach the estimate?|100*(1/0.7-1)|%|Upside is measured from the lower traded price.|share
`,
);
set(
  "dcf",
  "Discounted cash flow",
  "dcf",
  `
0|A customer promises £108 in one year. At an 8% annual discount rate what is it worth today?|108/1.08|£|Divide a future payment by one plus the rate.
1|A £12m grant arrives at the end of year three. Find its present value using 9% annual compounding.|12/1.09^3|£m|Apply three discount periods.
1|Invest £80m now and receive £48m at the end of each of two years. Find net present value at 10%.|48/1.1+48/1.1^2-80|£m|Discount receipts separately and subtract the initial outlay.
1|What annual discount rate makes a single £144 payment in two years worth £100 today?|100*((144/100)^(1/2)-1)|%|Take the square root of the value multiple.|irr
1|A project pays £6m every year forever, beginning in one year. What is the present value at 7.5%?|6/0.075|£m|Divide the first annual payment by the discount rate for a flat perpetuity.
1|Next year’s cash flow is £9m. It then grows at 2% forever. At 8% WACC, value operations today.|9/(0.08-0.02)|£m|The numerator is already next year’s amount.
2|Year five free cash flow is £14m. At 9% WACC and 3% perpetual growth, what is terminal value at the end of year five?|14*1.03/(0.09-0.03)|£m|Roll the final forecast forward once before capitalising it.
2|At year four, apply an exit multiple of 8 to £27m EBITDA. What is that exit worth today at 11% with annual year-end discounting?|27*8/1.11^4|£m|The terminal multiple gives a future value, so discount it for four years.
2|A DCF has £42m of discounted explicit cash flows and an undiscounted £245m terminal value in year three. Net debt is £31m. Find equity value at 10% WACC.|42+245/1.1^3-31|£m|Discount only the terminal amount, then bridge to equity.
1|Discounted forecast cash flow is £65m and discounted terminal value £195m. What percentage of enterprise value lies beyond the forecast?|100*195/(65+195)|%|Use the present values of both components.
2|Present enterprise value is £220m, entirely from a growing perpetuity. Next year’s cash flow is £11m and WACC is 8%. What growth rate is implied?|100*(0.08-11/220)|%|The cash yield gives the spread between discount and growth rates.
2|At a 10% discount rate what is the present value of five annual £3m payments, first paid immediately?|3+3/1.1+3/1.1^2+3/1.1^3+3/1.1^4|£m|Count the first receipt at time zero and discount only the remaining four.
1|A £100m year-one cash flow arrives evenly through the year. Using mid-year discounting at 12%, calculate its present value.|100/1.12^0.5|£m|Use half a year as the representative payment date.
2|A forecast grows current sales of £180m by 10% and earns a 20% EBIT margin. Cash tax is 25% of EBIT. Next year’s depreciation, capex and additional working capital are £6m, £11m and £4m. Find unlevered free cash flow.|180*1.1*0.2*0.75+6-11-4|£m|Forecast operating earnings, tax them and then reconcile cash investment.
2|WACC rises from 8% to 9% with perpetual growth of 2% and fixed first cash flow. What percentage of the original growing perpetuity value is lost?|100*(1-(0.08-0.02)/(0.09-0.02))|%|Hold the numerator constant and compare the two rate spreads inversely.
1|The expected dividend next year is 32p per share. At a 9% equity return and 3% constant dividend growth, find today’s share value in pounds.|0.32/(0.09-0.03)|£|Use the equity discount rate and convert pence into pounds.|share
2|A project needs £100k today and pays £45k in year one. How large must the year-two receipt be to break even in present value at 8%?|(100-45/1.08)*1.08^2|£k|Find the remaining present value requirement and compound to year two.
2|An expansion produces a £40m NPV with probability 30%, £8m with probability 50%, and a £22m loss otherwise. Find expected NPV.|40*0.3+8*0.5-22*0.2|£m|Include the loss with a negative sign and the residual probability.|probability
2|A sale can close now at £80m or in two years at £100m with no interim cash. How much more is the later offer worth in today’s money at 9%?|100/1.09^2-80|£m|Use one valuation date before comparing the offers.
2|A firm has an equity valuation of £180m, £30m net debt and £50m present value from explicit cash flows. With a terminal discount factor of 0.64, find undiscounted terminal enterprise value.|(180+30-50)/0.64|£m|Reverse the equity bridge and remove explicit value before reversing the discount.
`,
);
set(
  "capital",
  "Cost of capital",
  "dcf",
  `
1|The risk-free rate is 3%, market premium 5% and equity beta 1.4. Find the cost of equity under CAPM.|3+1.4*5|%|Add the risk-free return after scaling only the premium.|beta
2|The market is expected to return 9% and cash yields 4%. A stock’s required return is 11.5%. Infer CAPM beta.|(11.5-4)/(9-4)|times|Compare both returns in excess of cash.|beta
1|Debt costs 7.5% before tax with immediate interest relief at 24%. Find the after-tax borrowing cost.|7.5*(1-0.24)|%|Only the unrecovered portion is an economic cost.
2|A company funds itself with £120m debt at 6% and £280m equity requiring 11%. Find WACC with 25% tax and full deductibility.|(120*6*0.75+280*11)/400|%|Apply market weights to after-tax debt and pre-personal-tax equity returns.
1|Target debt to equity is 60%. Find debt as a percentage of total funding.|100*0.6/1.6|%|With one unit of equity, capital is 1.6 units.
2|A business targets 9% WACC. Equity costs 12% and after-tax debt costs 4.5%. What debt weight achieves this assuming fixed component rates?|100*(12-9)/(12-4.5)|%|Each unit switched replaces an expensive source with a cheaper one.
2|An unlevered beta is 0.8. Assume zero debt beta, 25% tax and debt worth half of equity. Find equity beta using the standard tax-adjusted relevering formula.|0.8*(1+0.75*0.5)|times|Multiply asset beta by one plus after-tax debt to equity.|beta
2|A peer has equity beta 1.56, debt of £50m and equity of £100m. Strip leverage at 20% tax assuming zero debt beta and the standard tax-adjusted formula.|1.56/(1+0.8*50/100)|times|Divide by the leverage multiplier.|beta
1|What annual tax saving does £75m debt at 8% generate for a profitable borrower taxed at 22% with full deductibility?|75*0.08*0.22|£m|Tax relief applies to interest rather than principal.
2|A perpetual £40m loan has a 6% coupon. Discount certain annual interest tax savings at 6%. Tax is 25%. Find their present value.|40*0.06*0.25/0.06|£m|Value the tax saving as a level perpetuity.
1|A 4.2% government yield plus a 185 basis point spread gives what annual borrowing rate?|4.2+185/100|%|Convert the spread to percentage points.|bps
1|A hurdle rate is 12% nominal. At 3% inflation, what exact real rate is equivalent?|100*(1.12/1.03-1)|%|Divide growth factors to remove inflation.
1|An annual nominal loan rate of 8% compounds quarterly. Find the effective annual rate.|100*((1+0.08/4)^4-1)|%|Compound four quarterly interest factors.|irr
2|Invested capital opens at £210m and closes at £250m. EBIT is £40m and cash tax on operations is 25%. Find return on average invested capital.|100*40*0.75/((210+250)/2)|%|Use after-tax operating earnings and the average funding base.
1|A division earns 14% on £85m invested capital against a 10% required return. Find annual economic profit.|85*(0.14-0.1)|£m|Multiply the return spread by capital employed.
1|Net income is £24m. Book equity rises from £125m to £175m. Find return on average equity.|100*24/((125+175)/2)|%|Match the earnings period to average book equity.|share
2|An investment earns 9% nominal in euros. Each euro is worth 4% less sterling at exit. Find the unhedged return to a sterling investor.|100*(1.09*0.96-1)|%|Compound local performance with the currency factor.|irr
1|A board values a £54m perpetual stream of annual cash at £720m with no growth. What discount rate does it use?|100*54/720|%|Rearrange the level perpetuity formula.
2|Debt is 25% of capital at a 4% after-tax rate. Preferred equity contributes 15% at 7%. Ordinary equity costs 12%. Find the blended return required.|0.25*4+0.15*7+0.6*12|%|Allocate the residual funding weight to ordinary equity.|weighted
2|The cost of equity rises by 150 basis points while debt cost and market weights stay fixed. With debt to equity of 0.5, what is the WACC increase in basis points?|150/1.5|basis points|Multiply the change by equity’s share of total funding.|bps
`,
);
set(
  "buyouts",
  "Paper LBOs",
  "lbo",
  `
1|A sponsor pays 9 times £24m EBITDA and borrows 5 times EBITDA. No other uses or sources exist. Find the cash equity cheque.|(9-5)*24|£m|Equity covers the gap between entry price and debt.
2|Entry EV is £320m on a cash-free, debt-free basis. Fees cost £14m and the balance sheet needs £8m cash. Lenders provide £190m and managers roll £22m of equity. What must the sponsor contribute?|320+14+8-190-22|£m|Total the uses before deducting both other funding sources.
1|A sponsor invests £84m and sells its stake for £168m after receiving £21m in dividends. What is its gross MOIC?|(168+21)/84|times|Include interim distributions once in total proceeds.
1|Equity grows from £45m to £90m over five years with no distributions. Find annual IRR.|100*((90/45)^(1/5)-1)|%|Take the fifth root of the multiple.|irr
2|An investor wants 20% per year for four years on £65m equity with no interim cash. Exit net debt will be £42m. Find required exit enterprise value.|65*1.2^4+42|£m|Compound equity first and add exit net debt.|irr
2|Forecast exit EBITDA is £38m at 8 times and net debt £88m. What maximum entry equity cheque achieves 2.4 times money with no distributions?|(38*8-88)/2.4|£m|Work backwards from the equity proceeds, not enterprise value.
2|An £80m sponsor cheque must return 2.5 times capital on exit. Net debt will be £55m. What exit EBITDA is needed at 7.5 times?|(80*2.5+55)/7.5|£m|Recover required enterprise value before dividing by the multiple.
2|At sale the business earns £31m EBITDA. The fund needs £200m proceeds with £48m net borrowings then outstanding. Find the minimum exit multiple.|(200+48)/31|times|The exit must cover equity and lenders.
1|Opening term debt is £160m. Scheduled amortisation is 5% of original principal each year. Find outstanding debt after three years with no prepayment.|160*(1-3*0.05)|£m|Use a fixed annual principal reduction.
1|A mezzanine loan of £50m accrues 10% payment-in-kind interest each year. Find its balance after three years without repayments.|50*1.1^3|£m|Capitalised interest earns further interest.
2|£48m cash is available before mandatory principal of £12m. Half of the remainder must sweep debt. What is total principal repaid?|12+0.5*(48-12)|£m|Apply the sweep after mandatory payments.
2|A borrower starts with £14m cash, generates £8m after interest and must repay £20m principal. Minimum cash is £6m. How much should it draw on its revolver?|6-(14+8-20)|£m|Borrow only the shortfall against the minimum cash balance.
1|Net debt is £138m and the covenant ceiling is 4.5 times EBITDA. At £34m EBITDA how much extra net debt is permitted?|4.5*34-138|£m|Subtract actual debt from the permitted amount.
2|A sponsor expects EBITDA of £56m with £196m net debt. What percentage can earnings fall before leverage exceeds 4 times if debt is fixed?|100*(1-196/4/56)|%|Find the earnings floor implied by the covenant first.
2|Interest is 8% of average debt. Opening debt is £120m and the firm repays £30m evenly through the year. Find interest expense.|0.08*(120+90)/2|£m|Use the average of opening and closing principal.
2|A business buys at 7 times £20m EBITDA and sells at 9 times £27m. Using entry multiple for operational growth, what value is attributed to multiple expansion?|27*(9-7)|£m|Under this convention revalue the exit earnings at the extra turns.
2|A sponsor’s equity gain is £95m. Enterprise value rose £62m and there were no distributions or fresh equity. How much did net debt decline?|95-62|£m|Equity gains comprise enterprise gains plus net debt reduction.
2|The business exits for £285m with £85m net debt. Management owns 12% of equity throughout. Find proceeds to the sponsor after a £10m exit fee shared pro rata.|(285-85-10)*0.88|£m|Deduct the fee at company level before splitting proceeds.
2|A target has £28m EBITDA. Debt is capped at the lower of 5 times EBITDA or a loan supporting 3 times EBITDA-to-interest cover at 8%. What is the maximum principal?|28/(3*0.08)|£m|Compare £140m under the leverage test with principal from the interest limit.
2|A fund buys at 10 times EBITDA using six turns of debt. At exit EBITDA is 25% higher, the multiple falls to eight and debt is down to two times original EBITDA. Find equity MOIC without dividends.|(8*1.25-2)/(10-6)|times|Measure everything in units of original EBITDA.
`,
);
set(
  "mergers",
  "M&A and accretion",
  "eps",
  `
0|A buyer offers £7.50 for a share trading at £6 immediately before the approach. What premium is offered?|100*(7.5/6-1)|%|Express the increase relative to the original price.
1|The buyer offers £4 cash plus 0.3 of its own £18 shares for each target share. Find consideration per target share.|4+0.3*18|£|Value the fractional share and add cash.
1|An all-share offer is worth £15 per target share at a buyer price of £24. What is the exchange ratio in buyer shares per target share?|15/24|shares|Divide offer value by the price of the consideration shares.
2|The buyer has 80m shares. It issues 0.6 shares for each of 50m target shares. What percentage of the combined group will target owners hold?|100*0.6*50/(80+0.6*50)|%|Divide newly issued shares by the enlarged share count.
1|A bidder with £90m earnings buys a business earning £24m. It pays only with cash earning no return. There are 60m bidder shares and no adjustments. What is combined EPS?|(90+24)/60|£|Cash consideration creates no new shares.
2|The buyer earns £40m on 20m shares. It acquires £12m earnings by issuing 8m shares. Find the percentage dilution to EPS without synergies.|100*(1-((40+12)/(20+8))/(40/20))|%|Compare the enlarged EPS with the standalone figure.
2|An acquisition is funded with £120m incremental debt at 7%. The target earns £11m after tax. With immediate interest relief at 25%, find incremental net earnings.|11-120*0.07*0.75|£m|Deduct only after-tax financing cost from after-tax profit.
2|A company with EPS of £2.50 issues 10m shares for a target earning £18m after tax. What annual pre-tax synergies make EPS neutral at 30% tax?|(2.5*10-18)/0.7|£m|Cover required earnings on new shares after allowing for tax on savings.
2|A £150m cash purchase will be entirely debt funded. Target net income is £9m and incremental interest is deductible at 20%. Find the break-even pre-tax loan rate.|100*9/(150*0.8)|%|Neutrality requires after-tax interest to absorb exactly the target’s net income.
2|At completion a buyer issues 12m shares worth £5 each and pays £38m cash. Identifiable net assets have fair value £74m. Find goodwill for 100% ownership ignoring deferred tax.|12*5+38-74|£m|Combine both forms of consideration before deducting net assets.|statements
1|Net assets on the target balance sheet are £45m. Property is worth £8m more and a new liability of £3m is identified. Find fair net assets ignoring tax.|45+8-3|£m|Only the incremental asset and liability adjustments are needed.|statements
2|A deal creates a £25m customer list with a five-year straight-line life. At 24% tax and full deductibility, how much does this reduce annual EPS on 40m shares, in pence?|100*25/5*0.76/40|pence|Tax-effect the annual amortisation and convert pounds per share to pence.
2|Annual revenue synergies are £30m at 40% contribution margin. Duplicate overhead of £7m disappears. What annual net income uplift follows at 25% tax?|(30*0.4+7)*0.75|£m|Only incremental contribution from revenue is profit. Cost savings count in full before tax.
1|Cost savings of £16m a year reach 30% of run rate in year one and 80% in year two. Find cumulative pre-tax savings through year two.|16*(0.3+0.8)|£m|Sum realised fractions of a full year.
2|A bidder pays a £45m premium and spends £9m today on integration. What constant after-tax savings from year one forever justify both at a 10% discount rate?|(45+9)*0.1|£m per year|Set the present value of the savings equal to total incremental cost.|dcf
2|A £30m earnout is payable in two years with a 40% probability. Discount the expected amount at 8%. Find its present value.|30*0.4/1.08^2|£m|Probability-weight the payout before discounting.|dcf
1|A £230m target is financed 60% in cash. Of that cash consideration, 75% comes from new debt. Find borrowing required.|230*0.6*0.75|£m|The borrowing fraction applies only to cash consideration.
2|A bidder has 75m shares and wants former target holders to own 25% of the merged group. How many new shares must it issue?|75*0.25/0.75|million shares|Existing holders retain 75% of the new total.|share
2|A group buys 80% for £160m. Remaining interests have £35m fair value and identifiable net assets total £147m. Calculate full goodwill assuming no previous holding.|160+35-147|£m|Include the outside interest at fair value for full goodwill.|statements
2|A 6m share target is offered a fixed ratio of 1.2 buyer shares. The buyer price falls from £10 to £8.50. By how much has total offer value fallen?|6*1.2*(10-8.5)|£m|A fixed exchange ratio passes buyer price movements to target holders.|share
`,
);
set(
  "issuance",
  "Equity capital markets",
  "share",
  `
0|A primary offering places 18m shares at £3.40. Find gross funds raised for the issuer.|18*3.4|£m|Multiply primary shares by issue price.
1|An IPO sells 40m shares at £2.50. Existing owners sell 16m of those. How much reaches the company before fees?|(40-16)*2.5|£m|Secondary proceeds belong to selling shareholders.
1|A placing raises £85m gross. Banks charge 2.5% and fixed expenses total £0.9m. Find net proceeds.|85*(1-0.025)-0.9|£m|Apply percentage fees to the gross amount then deduct fixed costs.
2|The issuer needs £96m net at an offer price of £4 per share. Fees consume 4% of proceeds. How many million shares must be issued?|96/(4*0.96)|million shares|Divide by net cash received per share.
1|A company raises £36m at a pre-money equity valuation of £144m. What percentage does the new investor receive with no fees?|100*36/(144+36)|%|The new cheque forms part of the post-money value.
2|An investor owns 15% of 80m shares and buys none of a new 20m share issue. How many percentage points of ownership are lost?|15-100*0.15*80/(80+20)|percentage points|Hold the original share count fixed as the denominator expands.
1|A one-for-four rights issue is offered at £5 when the stock trades cum-rights at £8. Find the theoretical ex-rights price.|(4*8+5)/5|£|Spread the value of four old shares and one subscription across five shares.
2|A two-for-five rights issue at £3 accompanies a cum-rights price of £6.50. What is the theoretical value of the entitlement attached to each old share?|6.5-(5*6.5+2*3)/7|£|Subtract the theoretical ex-rights price from the old price.
1|A shareholder holds 7,200 shares before a three-for-eight rights issue at £2.25. How much cash is needed to take up all rights?|7200*3/8*2.25|£|Calculate the new share entitlement before pricing it.
2|A company targets £60m gross from a one-for-five offer with 75m existing shares. What discount to a £5.20 market price is needed?|100*(1-60/(75/5)/5.2)|%|Back out issue price from the entitlement count.
1|Investors submit valid orders worth £840m for an issue of £280m. Find book coverage.|840/280|times|Compare eligible demand with the amount offered.
2|A 12m share book receives 9m orders at £7 or higher, a further 6m at £6.80 and 3m at £6.50. At £6.80 what percentage of demand exactly at that price can be filled after higher bids are filled?|100*(12-9)/6|%|Allocate higher orders first. Exclude orders below the offer price.
1|A 15% overallotment is exercised in full on a 28m share base offering at £4.50. Find the incremental gross proceeds.|28*0.15*4.5|£m|Value just the extra shares.
2|An investor applied for 15,000 shares and received a 40% allocation at 180p. The first closing price is 207p. Find the paper gain in pounds.|15000*0.4*(207-180)/100|£|Only allocated shares participate in the price movement.
1|A company has 90m listed shares. Founders hold 36m locked shares and a separate strategic investor holds 9m restricted shares. Find free float as a percentage of total shares.|100*(90-36-9)/90|%|Subtract both restricted blocks from total stock.
2|A firm has 20m shares on 1 January and issues 8m more on 1 October. Find the weighted average count for the calendar year using whole months.|20+8*3/12|million shares|Weight only the incremental shares for the period outstanding.|eps
2|Net profit is £47m and preference dividends are £5m. Ordinary shares average 21m. Calculate basic EPS.|(47-5)/21|£|Only earnings available to ordinary holders belong in basic EPS.|eps
2|Basic earnings are £54m on 24m shares. Conversion adds 6m shares and saves £4m interest before 25% tax. What is if-converted EPS?|(54+4*0.75)/(24+6)|£|Restore after-tax interest and update the share count together.|eps
1|A company pays 28p dividends on £1.40 EPS. What share of earnings is retained?|100*(1-0.28/1.4)|%|Remove the payout ratio from one.|eps
2|A quoted company’s equity is worth £400m. It distributes £12m cash dividends and repurchases £20m of shares over the year. Calculate total payout yield on opening equity value.|100*(12+20)/400|%|Both forms of capital return enter total payout.
`,
);
