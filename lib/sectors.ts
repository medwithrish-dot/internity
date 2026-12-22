import {buildBrief} from "./dealCases.ts";
import type {Question} from "./types.ts";
export const sectors:Question[]=[];
function pack(name:string,names:string,concept:string,source:string){
 const [rows,questions]=source.trim().split("\n\n");
 const data=rows.split("\n").map(line=>{
 const [caption,...values]=line.split("|");
 return [caption,...values.map(c=>c.replace("=",":"))].join("|");
 }).join("\n");
 sectors.push(...buildBrief(name,names,data,concept,questions));
}
pack("Larch · Workplace pensions","Coast|Hills|Plains","weighted",`
Eligible staff last year|Thousands=40 27 35
Eligible staff this year|Thousands=42 30 36
Enrolment this year|Under 30 (% of eligible under 30s)=50 60 75|30+ (% of eligible 30+)=80 70 60
Eligible ages this year|Under 30 (%)=40 25 50
Mean pot this year|Under 30 (£k)=4 6 8|30+ (£k)=21 17 24
Employer match this year|Per enrolled person (£)=300 420 360

1|Which district recorded the fastest proportional growth in eligibility?|?Hills;Coast;Plains;A tie|Hills grew 3/27 or 11.11%. Coast grew 5% and Plains about 2.86%.|A B|Compare increases relative to starting populations.
2|How many Coast employees under 30 enrolled this year?|B1*1000*D1*C1/10000|people|Apply the age share before the participation rate.
2|What is the combined pension value of enrolled workers aged 30 or over in Plains?|B3*(100-D3)*C3b*E3b/10000|£m|Two factors in thousands give millions. Use the older age share.
2|What percentage of all eligible staff in Hills enrolled across both age bands?|(D2*C2+(100-D2)*C2b)/100|%|Weight participation by the eligible age mix.
2|Find the annual employer match across all Plains participants.|B3*(D3*C3+(100-D3)*C3b)*F3/10000|£k|Combine both enrolled cohorts then apply the same payment.
2|How much larger is the mean pot for older participants than younger ones in the district with the lowest overall enrolment rate? Include ties if any.|?£11k and £16k;£17k;£11k alone;£16k alone|Coast enrolment is 68%. Hills and Plains both reach 67.5%. Their respective pot differences are £11k and £16k.|C D E|Check both age bands before comparing means.
1|Which district added the most new pension savers compared with last year?|?Cannot establish;Hills;Plains;Coast|Last year’s eligible population does not reveal last year’s enrolled population or entrants.|A C|Check which period the enrolment rates cover.
`);

pack("Moorlight · Campus recruitment","Reading|Hull|Stirling","weighted",`
Applications|Spring=800 520 960|Summer=1300 800 1100
Spring online test|Invited=640 390 720|Completed=480 351 540
Spring assessment centre|Invited=120 117 108|Attended=105 90 96
Spring offers|Made=42 36 48|Accepted=35 33 40
Campus spend|Spring (£)=8400 7920 8800|Summer (£)=9100 10000 9900
Spring survey, multiple choices|Sample=200 150 250|Mentoring (%)=70 64 58|Location (%)=55 42 72

1|Find the additional summer applications per extra pound of spend at Reading, compared with spring.|(A1b-A1)/(E1b-E1)|applications per £|Compare incremental applications and incremental spend.
2|Which campus delivered the cheapest spring acceptance and at what cost?|?Stirling £220;Hull £220;Reading £200;Hull £240|Costs per acceptance are £240, £240 and £220. Offered places are not all accepted.|D E|Use accepted places as the denominator.
1|Across all campuses, how many students completed the spring online test but received no centre invite? Assume everyone invited had completed it.|B1b+B2b+B3b-C1-C2-C3|students|Subtract invitations, not attendees, from completions.
2|At the campus with the highest test completion rate among invitees, what percentage of centre attendees accepted offers?|100*D2b/C2b|%|Hull completed 90%, compared with 75% at each other campus. Use centre attendance for the final rate.
1|What proportion of all unaccepted spring offers came from Stirling?|100*(D3-D3b)/(D1+D2+D3-D1b-D2b-D3b)|%|Count only offers left unaccepted in both numerator and denominator.
2|What is the smallest possible number of survey respondents across all campuses selecting both priorities?|F1*(F1b+F1c-100)/100+F2*(F2b+F2c-100)/100+F3*(F3b+F3c-100)/100|people|Calculate the unavoidable overlap inside each sample before adding.
1|What is the summer offer rate at Hull?|?Missing summer offers;4.5%;6.92%;4.13%|The offer table covers spring only. Combining a spring count with summer applications would mix cohorts.|A D|Match both the candidate group and the period.
`);

pack("Ivory Dock · Analyst workshops","Modelling|Pitching|Research","weighted",`
First sitting|Seats=60 45 52|Present=48 39 44
Repeat sitting|Seats=40 55 38|Present=38 42 30
Both sittings|Attended both=8 6 4
Learning hours|First=3 2 4|Repeat=2 2 3
Resource costs|Fixed (£)=600 320 800|Per attendance (£)=5 8 4
Evaluation across unique attendees|Positive=60 54 49|Negative=12 9 7

1|How many different people attended at least one Modelling sitting?|A1b+B1b-C1|people|Deduct the repeat visitors once.
2|Which workshop had the best overall seat utilisation across both sittings?|?Modelling;Pitching;Research;Modelling and Research|Modelling used 86 of 100, Pitching 81 of 100 and Research 74 of 90. Average the sessions using seat capacity.|A B|Compare attendance against all available seats.
2|What was the Research workshop’s cost per learner-hour including fixed costs?|(E3+(A3b+B3b)*E3b)/(A3b*D3+B3b*D3b)|£|Charge both visits for repeat learners and weight hours by the session attended.
1|At which subject did second-sitting attendance exceed initial attendance despite a lower occupancy rate?|?Pitching;Research;Modelling;None|Pitching rose from 39 to 42 people but fell from 86.67% to 76.36% full. Both other attendance counts fell.|A B|Check counts and rates separately.
2|Assuming each person gives at most one evaluation per workshop, how many unique Pitching attendees gave neither rating?|A2b+B2b-C2-F2-F2b|people|Remove repeated attendees before subtracting responses.
1|Calculate the ratio of positive to negative responses, pooled across subjects.|(F1+F2+F3)/(F1b+F2b+F3b)|positive per negative|Use total reactions rather than an average of three ratios.
2|A sponsor covers half the fixed cost of any workshop delivering at least 200 learner-hours. How much does it pay in total?|(E1+E3)/2|£|Hours are 220, 162 and 266 respectively. Apply sponsorship to qualifying fixed costs only.
`);
pack("Baytree · Digital investment budget","App|Portal|Kiosk","reverse",`
Annual plan|Allocation (£k)=480 720 Withheld
Development|Share (%)=42 35 50
Testing|Share (%)=18 18 14
Training|Share (%)=10 12 8
Hosting|Share (%)=20 25 15
Development less testing|Gap (£k)=115.2 122.4 108

1|Recover the annual Kiosk allocation from the development and testing lines.|F3*100/(B3-C3)|£k|The cash gap represents the difference between two shares of one budget.|216;600;168.75
1|Despite identical testing proportions, how much more is allocated to Portal testing than App testing?|(A2*C2-A1*C1)/100|£k|Apply the common percentage to the gap in budgets.
2|Everything outside the four named costs is contingency. How much does Kiosk reserve for it?|F3*(100-B3-C3-D3-E3)/(B3-C3)|£k|First recover the budget from the gap, then allocate the missing share.
2|How much of the combined App and Portal budget goes to hosting, as a percentage?|(A1*E1+A2*E2)/(A1+A2)|%|Use a budget-weighted rate.
2|If App training is cut by 20% of its cash amount and all savings move to testing, what is the new testing share?|C1+D1*0.2|%|Move one fifth of the training share, not twenty points.
1|By what percentage must Portal development spending fall to equal testing spending at constant budget?|100*(B2-C2)/B2|%|Measure the cut against initial development spending.
2|An extra £12k is added to the App budget solely for hosting. Find the new hosting percentage.|100*(A1*E1/100+12)/(A1+12)|%|Increase both the total and the hosting amount.
`);

pack("Firth Freight · Distribution routes","Canal|Moor|Vale","units",`
Scheduled services|Weekly trips=36 52 40
Vehicle rating|Tonnes per trip=15 10 12
Loads|Capacity used (%)=80 75 90
Mileage|Return journey (km)=140 110 175
Fuel use|Litres per 100 km=26 21 24
Customer rate|£ per delivered tonne=33 38 36

2|Two routes deliver equal weekly tonnage. How much higher is the larger of their weekly billings? Assume all trips run.|A3*B3*C3*(F3-F1)/100|£|Canal and Vale each deliver 432 tonnes. Compare their prices on that base.
1|At full schedule, how far do all vehicles travel each week?|A1*D1+A2*D2+A3*D3|km|Distances already cover both directions.
2|What is the weekly fuel bill for the route with most unused tonnes at £1.60 per litre?|A2*D2*E2/100*1.6|£|Spare tonnes are 108, 130 and 48 respectively. Price the fuel for the middle route.
1|How many extra tonnes could Vale carry each week by lifting utilisation five percentage points?|A3*B3*0.05|tonnes|Use rated capacity for a percentage-point increase.
2|What average rate per tonne would keep Moor revenue constant if its weekly load factor fell to 60%?|F2*C2/60|£|Lower volume requires a price that moves inversely with utilisation.
2|Canal vehicles switch to 20 litres per 100 km. What percentage of the original fleet’s weekly fuel use is saved?|100*A1*D1*(E1-20)/(A1*D1*E1+A2*D2*E2+A3*D3*E3)|%|Divide the local fuel reduction by original fleet consumption.
1|Which route made the largest weekly operating profit?|?Unknown;Vale;Canal;Moor|Tariffs and volumes support revenue. Actual fuel prices, wages and vehicle costs are missing.|E F|Check whether all operating costs are available.
`);

pack("Silver May · Office staffing","London|Bristol|Glasgow","ratios",`
Employment|Permanent (%)=80 75 90
Permanent staff|People=192 135 144
Grade mix across all staff|Analyst (%)=40 50 35|Associate (%)=25 20 30
Working patterns|Part time=20 16 30
Weekly hours|Part time=18 20 24|Full time=36 40 40
Leased space|Desks=175 125 112

1|How many temporary staff work in Bristol if all workers are permanent or temporary?|B2*100/A2-B2|people|Recover total employees before subtracting permanent roles.
2|What is the total analyst headcount across all three offices?|B1*C1/A1+B2*C2/A2+B3*C3/A3|people|Each grade share applies to the entire local workforce.
2|Express Glasgow staffing in full-time equivalents using its own full-time week.|B3*100/A3-D3+D3*E3/E3b|FTE|Replace each part-time head with the fraction of a full week worked.
2|How many London staff are neither analysts nor associates, assuming mutually exclusive grades?|B1*(100-C1-C1b)/A1|people|Apply the residual grade share to total staff.
1|What percentage of Bristol staff could be seated at once if each requires one desk?|F2*A2/B2|%|Desks cover a fraction of all workers, regardless of hours.
2|Each associate can supervise up to two analysts. How many extra associates does Bristol require under that rule?|B2*C2/A2/2-B2*C2b/A2|people|There are 90 analysts needing 45 supervisors. Deduct existing associates.
1|How many of Glasgow’s part-time workers are permanent analysts?|?Cannot determine;30;16;9|The three separate classifications give no intersection. A joint breakdown is needed.|A C D|Avoid assuming independent classifications.
`);

pack("Copper Film · Streaming subscriptions","Basic|Plus|Family","cash",`
Start of June|Accounts=8000 4500 3200
June starts|New accounts=560 400 180
June cancellations|Opening accounts lost=640 225 96
June upgrades between tiers|Entering=0 200 100|Leaving=240 60 0
July price|£ per account=6 10 15
Direct cost|£ per account=2 3 5

1|After external starts, cancellations and transfers, what is the closing Plus account count?|A2+B2-C2+D2-D2b|accounts|Include both incoming and outgoing upgrades.
1|Across all tiers, what is net customer growth in June in accounts?|B1+B2+B3-C1-C2-C3|accounts|Internal moves cancel across the whole platform.
2|If no further changes occur, what gross contribution is earned from Family customers in July?|(A3+B3-C3+D3-D3b)*(E3-F3)|£|Multiply the closing count by price less direct cost.
2|Which tier has the greatest proportional decline including transfers, and by how much?|?Basic by 4%;Plus by 5%;Basic by 8%;Family by 3%|Basic loses 320 net from 8,000. Plus and Family grow after transfers. Cancellations alone overstate the decline.|A B C D|Compare each signed net movement against its own opening base.
2|If all 240 departures from Basic are upgrades to Plus or Family, and the 60 departures from Plus all go to Family, how many went straight from Basic to Family?|D3-D2b|accounts|Remove the known Plus contribution from Family inflows.
1|What percentage of opening accounts cancelled, ignoring tier switches?|100*(C1+C2+C3)/(A1+A2+A3)|%|Use only external losses divided by opening accounts.
2|If every remaining Basic account moves to Plus in July, how much does monthly revenue rise with no customer losses?|(A1+B1-C1+D1-D1b)*(E2-E1)|£|Apply the price gap to the June closing count.
`);
pack("Quarry · Equity syndication","Institutions|Employees|Retail","share",`
Order book|Shares sought (m)=84 12 50
Offer split|Initial allocation (m)=48 9 23
Price terms|List (£)=5 5 5|Discount (%)=0 10 0
Attrition|Cancelled before allocation (m)=4 2 5
Selling commission|% of proceeds=1.5 0 2
Stock origin|Primary share (%)=75 100 60

1|How many orders measured in millions of shares remain unfilled after cancellations and initial allocation?|A1+A2+A3-D1-D2-D3-B1-B2-B3|million shares|Remove cancelled demand before allocated stock.
2|What gross proceeds go to the company from employee and retail subscriptions combined? Assume full settlement.|B2*C2*(1-C2b/100)*F2/100+B3*C3*F3/100|£m|Only primary shares raise company cash. Apply the staff discount.
1|What is the institutional book coverage after cancellations relative to its allocation?|(A1-D1)/B1|times|Divide surviving demand by stock offered to that group.
2|How much commission is due across all initial allocations at the actual prices?|(B1*C1*E1+B3*C3*E3)/100|£m|The employee tranche has zero commission.
2|How many shares in the offering come from existing holders?|(B1*(100-F1)+B2*(100-F2)+B3*(100-F3))/100|million shares|Secondary shares are the complement of primary shares.
2|A further 6m shares go to retail. By how many percentage points does the fulfilment rate of surviving retail demand improve?|100*6/(A3-D3)|percentage points|The denominator stays fixed when the issuer adds stock.
1|What is the cash cost of the employee discount relative to selling that allocation at list price?|B2*C2*C2b/100|£m|Apply the price concession only to allocated shares.
`);

pack("Bramble · Debt refinancing","Senior|Bridge|Notes","bond",`
Outstanding|Face (£m)=120 75 90
Current terms|Annual coupon (%)=5.5 8 6
Replacement|Annual coupon (%)=4.5 5.5 5
Settlement|Redemption per £100=102 100 104
New facility|Fee (% of face)=1 2 1.5
Time to existing maturity|Months=48 9 30

1|How much cash above par is required to retire all three debts today?|A1*(D1-100)/100+A3*(D3-100)/100|£m|Bridge debt repays at par. Sum only the premiums.
2|For the facility due soonest, how much interest is saved before original maturity if refinancing is immediate? Use simple interest.|A2*(B2-C2)*F2/1200|£m|Bridge matures first. Prorate the annual saving for its remaining months.
2|What is the simple payback in years for refinancing the Senior loan at equal face, including its redemption premium and new fee?|(D1-100+E1)/(B1-C1)|years|Express both upfront costs and annual savings as percentages of the same face.
1|What is the balance-weighted coupon on the old debt?|(A1*B1+A2*B2+A3*B3)/(A1+A2+A3)|%|Weight by outstanding principal.
2|What signed net saving is available from refinancing Notes over the remaining term, ignoring discounting? Include fees and redemption premium.|A3*((B3-C3)*F3/12-(D3-100)-E3)/100|£m|Subtract upfront costs from savings through original maturity.
2|Which facilities recover their upfront costs before maturity on simple undiscounted savings?|?Senior only;Senior and Bridge;Notes and Bridge;All three|Senior saves four points against three upfront. Bridge saves 1.875 against two. Notes save 2.5 against 5.5.|B C D E F|Compare remaining coupon savings with fee plus premium for each facility.
1|How much extra cash would be needed if all replacement loans raised exactly face value and all premiums and fees were paid at settlement?|(A1*(D1-100+E1)+A2*(D2-100+E2)+A3*(D3-100+E3))/100|£m|Face proceeds offset old principal only.
`);

pack("Prism Field · Export contracts","France|USA|Canada","fx",`
Customer invoices|Local currency (m)=12 15 18
Contract currency|Code=EUR USD CAD
Budget FX|Local units per £=1.2 1.5 1.8
Settlement FX|Local units per £=1.25 1.25 2
Forward cover|Invoice hedged (%)=60 40 75
Locked exchange|Local units per £=1.2 1.4 1.875

1|How many pounds millions were expected in total at budget rates?|A1/C1+A2/C2+A3/C3|£m|Divide each invoice by its own local units per pound.
1|Which unhedged invoice would gain the most sterling value versus budget at settlement?|?USD;EUR;CAD;All unchanged|Each invoice budgeted £10m. Without hedges the receipts are £9.6m, £12m and £9m.|A B C D|Compare translated amounts rather than raw currency moves.
2|How much sterling is received on the French invoice after the forward settles?|A1*E1/100/F1+A1*(100-E1)/100/D1|£m|Split the invoice before translating each portion.
2|What was the opportunity cost of forward cover on the US invoice versus converting everything at spot?|A2*E2/100*(1/D2-1/F2)|£m|Only the covered amount loses the benefit of the better spot rate.
2|What effective Canadian dollars per pound rate is achieved after hedging?|1/(E3/100/F3+(1-E3/100)/D3)|CAD per £|Divide original local proceeds by actual sterling received.
1|How much unhedged foreign currency exposure remains measured at budget rates in total?|A1*(1-E1/100)/C1+A2*(1-E2/100)/C2+A3*(1-E3/100)/C3|£m|Translate uncovered balances before adding them.
2|At settlement a bank takes 0.5% on spot conversions only. How much does it charge on the Canadian invoice?|A3*(1-E3/100)/D3*5|£k|One half per cent of a million pounds equals five thousand pounds.
`);

pack("Arc Light · Sponsor portfolio","Beacon|Dale|Estuary","lbo",`
Purchase|Enterprise (£m)=140 210 180
Entry financing|Debt (£m)=80 105 120
Realisation|Enterprise (£m)=210 245 195
Sale balances|Net debt (£m)=42 77 75
Duration|Years=3 2 4
Sale expenses|Fee (£m)=6 5 3

1|Which sponsor cheque at entry was largest, assuming only debt and equity financed each purchase?|?Dale;Beacon;Estuary;Equal cheques|Enterprise value minus entry debt gives £60m, £105m and £60m.|A B|Ignore exit financing when reconstructing entry funding.
2|What net MOIC did the shortest investment deliver, with no interim payments?|(C2-D2-F2)/(A2-B2)|times|Dale was held two years. Deduct debt and fees before comparing equity proceeds.
2|Find Beacon’s annual compound equity return without interim cash flows.|100*(((C1-D1-F1)/(A1-B1))^(1/E1)-1)|%|Annualise the net proceeds multiple over the holding period.
2|What share of Estuary’s pre-fee equity gain came from deleveraging? Assume no cash at entry.|100*(B3-D3)/(C3-D3-A3+B3)|%|Compare debt reduction with the increase in equity before fees.
2|What is the aggregate multiple on all entry equity after fees, with no other cash flows?|(C1+C2+C3-D1-D2-D3-F1-F2-F3)/(A1+A2+A3-B1-B2-B3)|times|Pool proceeds and invested equity independently.
2|How much less net debt at sale was needed for Estuary to deliver exactly twice the entry equity after its fee?|2*(A3-B3)-(C3-D3-F3)|£m|Each extra pound of debt repaid adds one pound of proceeds at the same sale price.
1|Can the portfolio’s dated annual return be computed from holding durations alone?|?No, calendar dates are missing;Yes, average deal returns;Yes, add holding periods;Yes, use the longest period|Holdings may overlap or start in different years. The portfolio cash flow dates are needed.|E|A relative duration gives no common time origin.
`);
pack("Reed Road · Treasury ladder","April|May|June","cash",`
Receipts|Contracts (£k)=480 340 580
Wages|£k=290 305 315
Other cash costs|£k=120 180 115
Capital projects|Spend (£k)=25 80 15
Financing|Scheduled debt repayment (£k)=15 20 35
Bank policy|Minimum cash (£k)=50 70 90

1|What is April’s net cash movement after scheduled repayments and all spending?|A1-B1-C1-D1-E1|£k|Separate the minimum balance policy from actual payments.
2|With £160k opening cash and no unlisted movements, what is the end-May shortfall against policy?|F2-(160+A1+A2-B1-B2-C1-C2-D1-D2-E1-E2)|£k|Carry April’s change into May before checking its floor.
2|What opening April cash would leave exactly £90k at end-June with no extra financing, regardless of intermediate floors?|F3+B1+B2+B3+C1+C2+C3+D1+D2+D3+E1+E2+E3-A1-A2-A3|£k|Work back from the required closing balance.
1|How much of the quarter’s total project budget falls in the smallest receipts month?|100*D2/(D1+D2+D3)|%|May has the lowest collections. Switch to project cash flows.
2|If £50k of June receipts arrive in May instead, what is the revised June net movement?|A3-50-B3-C3-D3-E3|£k|Moving receipts changes the month but not the quarter.
1|How many months generate positive cash before projects and financing but after wages and other costs?|?Two;One;Three;None|Operating movements are £70k, minus £145k and £150k.|A B C|Exclude investment and financing from the test.
2|What percentage of May’s other costs would need deferring to leave May cash unchanged, if all May project spend is also deferred?|100*(B2+C2+E2-A2)/C2|%|Remove project costs first. Cover the remaining deficit from other costs alone.
`);

pack("Oakstead · Merchant accounts","Micro|Small|Mid-size","bps",`
Active merchants|Number=2500 1000 300
Monthly volume|Transactions per account=120 650 2100
Ticket|Mean purchase (£)=25 40 55
Fees|Revenue (basis points of value)=90 65 40
Processing|Cost (pence per transaction)=8 9 10
Loss rate|Fraud (basis points of value)=12 10 8

1|Which segment handles the most transactions monthly?|?Small;Micro;Mid-size;A tie|Counts are 300,000, 650,000 and 630,000. Transaction counts differ from sterling value.|A B|Multiply account count by activity per account.
2|What is monthly fee revenue before fraud and processing for Mid-size merchants?|A3*B3*C3*D3/10000|£|Charge on total purchase value rather than transaction count.
2|What is the Micro segment’s contribution per purchase after fraud and processing, in pence?|C1*(D1-F1)/100-E1|pence|One basis point per pound is 0.01 pence.
2|What minimum average Small ticket covers processing after fraud at the stated fee?|E2*100/(D2-F2)|£|Set net ad valorem fees equal to the fixed processing cost.
1|How much would a universal one-penny reduction in processing charges save each month?|(A1*B1+A2*B2+A3*B3)/100|£|Multiply all purchases by £0.01.
2|At what basis point fee would Mid-size match the gross fee income per purchase of Small accounts?|D2*C2/C3|basis points|Match fee times ticket size across segments.
2|If Micro fraud losses double with volumes unchanged, by how much does annual contribution fall?|12*A1*B1*C1*F1/10000|£|The extra loss equals one more year at the original rate.
`);

pack("Rockpool · Debt collections","Current|Watch|Overdue","credit",`
Loans|Count=600 180 90
Outstanding|Mean loan (£k)=25 40 55
Default|12-month probability (%)=2 10 30
Collateral recovery|% of defaulted amount=70 50 20
Monitoring|Cost per account (£)=40 120 300
Yield|Annual gross (%)=6 8 11

1|What percentage of principal sits in Overdue loans?|100*A3*B3/(A1*B1+A2*B2+A3*B3)|%|Use amounts, not the share of account count.
2|How much annual expected loss remains in Watch after collateral recovery?|A2*B2*C2*(100-D2)/10000|£k|Apply default likelihood then the unrecovered fraction.
2|At the portfolio level, how many loans are expected to default within twelve months?|(A1*C1+A2*C2+A3*C3)/100|loans|Sum expected counts. Loan value does not enter this measure.
1|What is the annual monitoring bill per thousand pounds outstanding for Current accounts?|E1/B1|£|Both account count factors cancel.
2|Which segment’s expected losses alone exceed its stated annual gross yield on equal balances?|?Overdue;Current;Watch;None|Loss rates after recovery are 0.6%, 5% and 24%. Only 24% exceeds its corresponding yield of 11%.|C D F|Compare expected loss percentages with yield, excluding overhead.
2|What improvement in Overdue recovery, in percentage points, would halve expected losses at unchanged default risk?|(100-D3)/2|percentage points|Halve the unrecovered share rather than doubling recovery.
2|Assuming gross yield is earned on opening balances for a full year, what does Watch generate after expected losses and monitoring?|A2*(B2*F2/100-B2*C2*(100-D2)/10000-E2/1000)|£k|Convert monitoring into thousands before comparing with interest and losses.
`);

pack("Oriel · Store economics","Outlet|Flagship|Online","costs",`
Volume|Orders (k)=80 50 120
Basket|Gross order (£)=60 95 50
Returns|Fully refunded orders (%)=5 4 20
Goods|Cost per retained order (£)=35 50 27
Delivery|Cost per original order (£)=2 3 6
Premises and platform|Fixed (£k)=420 900 320

1|Which channel has the highest refund count despite its basket size?|?Online;Outlet;Flagship;Outlet and Flagship|Multiply order volume by returns. There are 24,000 online, 4,000 outlet and 2,000 flagship refunds.|A C|Returns are measured as a share of orders.
2|Assuming identical order values within each channel, what is net sales revenue across all channels after refunds?|A1*B1*(1-C1/100)+A2*B2*(1-C2/100)+A3*B3*(1-C3/100)|£k|Remove refunded sales before adding channels.
2|Returned stock can be resold at no loss. What is annual Online profit after stated costs?|A3*(1-C3/100)*(B3-D3)-A3*E3-F3|£k|Delivery is paid even on refunded orders.
1|Calculate Flagship fixed cost per retained order.|F2/(A2*(1-C2/100))|£|Both the order volume and overhead are quoted in thousands.
2|Online returns fall by five percentage points. How much more gross profit arises at unchanged order volumes if goods costs apply only to retained units?|A3*0.05*(B3-D3)|£k|Retained orders gain selling price less product cost.
2|How many thousand Outlet orders are required to cover fixed costs at current return rates if refunded goods are fully recovered?|F1/((B1-D1)*(1-C1/100)-E1)|thousand orders|Calculate expected contribution per original order.
1|Which channel has the largest number of repeat customers?|?No customer histories supplied;Online;Flagship;Outlet|Several orders may come from one customer. Order totals cannot establish repeat buying.|A|Identify the unit being counted.
`);

pack("Central Loom · Plant utilisation","Mill 1|Mill 2|Mill 3","weighted",`
Annual schedule|Days=240 250 200
Capacity|Units per day=1200 900 1500
Downtime|Days lost=20 10 25
Production|Actual units per running day=960 855 1200
Quality|Rejected (%)=5 4 3
Prices|Net £ per accepted unit=8 9 7

1|Which mill runs closest to rated daily output on days it operates?|?Mill 2;Mill 1;Mill 3;Mills 1 and 3 jointly|Running-day utilisation is 80%, 95% and 80%. Downtime does not change this comparison.|B D|Use daily capacity, ignoring schedule interruptions.
2|Find annual accepted units at Mill 1.|(A1-C1)*D1*(1-E1/100)|units|Remove lost days before quality failures.
2|Find the combined scheduled utilisation before rejects across the three mills.|100*((A1-C1)*D1+(A2-C2)*D2+(A3-C3)*D3)/(A1*B1+A2*B2+A3*B3)|%|Divide actual gross production by full scheduled capacity.
2|If Mill 3 recovers four lost days at its normal running rate, what extra sales value could it ship after rejections?|4*D3*(1-E3/100)*F3|£|Use the actual daily run rate and yield, not the rated maximum.
1|How many units did Mill 2 reject over its operating year?|(A2-C2)*D2*E2/100|units|Only units actually made can be rejected.
2|What share of total lost rated output from downtime is attributable to Mill 3?|100*C3*B3/(C1*B1+C2*B2+C3*B3)|%|Value lost days in rated units before comparing sites.
2|Which gives more incremental accepted units at Mill 1, one extra operating day or reducing rejection by half a percentage point for the existing schedule?|?Lower rejection by 144 units;One day by 144 units;Exactly equal;One day by 48 units|One day adds 960 × 95% = 912 accepted units. Improving the rate yields 220 × 960 × 0.005 = 1,056.|A C D E|Convert both interventions to saleable units.
`);
pack("Ash Row · Invoice finance","Trade|Export|Public","receivables",`
Invoice ledger|Face (£k)=750 960 600
Screening|Disputed (£k)=50 60 0|Other exclusions (£k)=100 20 50
Eligible advance|Rate (%)=85 75 80
Upfront fee on eligible face|Basis points=50 80 30
Interest on full advance|Simple annual (%)=6 8 5
Time to payment|Days on 360 basis=45 90 72

1|What proportion of the Export ledger qualifies if all exclusions are mutually exclusive?|100*(A2-B2-B2b)/A2|%|Exclude disputes as well as other ineligible bills.
2|What cash reaches Trade on day one if the fee is withheld from the advance and exclusions do not overlap?|(A1-B1-B1b)*(C1/100-D1/10000)|£k|The fee base is the qualifying ledger, before the advance haircut.
2|How much interest does Public incur before the invoices settle?|((A3-B3-B3b)*C3/100)*E3*F3/36000|£k|Use the stated fraction of a 360-day year.
1|Which ledger incurs the largest percentage interest charge on its advance over the collection period?|?Export;Trade;Public;All the same|The charges as a share of the advance are 0.75%, 2% and 1%. Upfront fees are separate.|E F|Scale annual rates by the collection periods.
2|On full collection of eligible Export invoices, how much is released after repayment and interest if fees were paid upfront and exclusions do not overlap?|(A2-B2-B2b)*(1-C2/100*(1+E2*F2/36000))|£k|Repay principal and interest from the eligible face value.
2|Trade resolves all disputes without affecting other exclusions. How much extra interest accrues over the original term if those invoices were previously excluded only for disputes?|B1*C1*E1*F1/3600000|£k|Calculate the additional advance and charge only for its duration.
1|For Public, what advance rate would yield exactly £385k after the upfront fee?|100*385/(A3-B3-B3b)+D3/100|%|Divide target cash by eligible face, then add the fee in percentage points.
`);

pack("Holme Cross · Syndicated lending","Lead|Partner|Club","revolver",`
Commitments|£m=120 90 40
Draw at opening|£m=90 45 20
Loan margin over reference rate|Basis points=210 200 190
Reference rate|Annual (%)=4 4 4
Fee on unused amounts|Annual basis points=60 50 40
Early repayment after six months|£m=30 5 10

1|What share of undrawn capacity is with Partner at opening?|100*(A2-B2)/(A1+A2+A3-B1-B2-B3)|%|Use available capacity across lenders.
1|What is the blended margin on the money initially borrowed?|(B1*C1+B2*C2+B3*C3)/(B1+B2+B3)|basis points|Weight by drawings rather than commitments.
2|What is the total Lead interest bill over one year if the only change is the midyear payment?|(B1-F1/2)*(D1/100+C1/10000)|£m|The paid amount stops accruing for half a year.
2|Assume repayments reopen the facility. How much is payable to Club in unused fees over the whole year?|(A3-B3+F3/2)*E3/10|£k|Apply the fee to average unused commitment and convert millions to thousands.
1|The borrower must keep utilisation at or below 50% just after the listed repayments. How much further can it draw with commitments unchanged?|(A1+A2+A3)/2-B1-B2-B3+F1+F2+F3|£m|Compare post-payment debt with half the facility.
2|How much does the borrower save this year from Partner’s early repayment, net of the extra unused fee, if the facility remains open?|F2*(D2*100+C2-E2)/20|£k|Half a year of avoided coupon is partly offset by unused fees.
2|A 75 basis point reference rate rise starts immediately after the midyear repayments. What does it add to total interest that year if balances then stay constant?|(B1+B2+B3-F1-F2-F3)*75/20|£k|Only second-half drawings are exposed.
`);

pack("Fox Path · Growth capital","Orchid|Palm|Elm","share",`
Existing ordinary shares|Millions=12 15 30
Founder stake before round|% of ordinary=60 40 36
New subscription|Investment (£m)=18 25 32
Subscription price|£ per share=3 5 4
Employee shares issued free after round|Millions=2 1 2
Cash costs paid by company|£m=1 1.5 2

1|What pre-money equity value does Palm’s round imply before employee shares?|A2*D2|£m|Use existing shares and the subscription price.
1|What proportion of Elm’s fundraising goes towards transaction costs?|100*F3/C3|%|Use subscription cash before expenses.
2|What is the final Orchid founder stake if founders neither subscribe nor receive employee shares?|A1*B1/(A1+C1/D1+E1)|%|Keep founder shares fixed through both issues.
2|What fraction of Palm belongs to the new subscriber immediately before the employee issue?|100*C2/(D2*A2+C2)|%|Compare investment with post-money equity on the same basis.
2|How many percentage points of ownership does the external Elm subscriber lose on the subsequent free issue?|100*C3/D3*(1/(A3+C3/D3)-1/(A3+C3/D3+E3))|percentage points|Compare the same investor before and after dilution.
2|At Orchid’s price, what extra cash would the new investor have to subscribe on top of the planned amount to own 40% after both issues? Assume no other buyers.|D1*(A1+E1)*0.4/0.6-C1|£m|The existing and employee shares must represent the other 60%.
1|Can we infer which company has the largest cash balance on closing?|?Opening cash is unknown;Elm;Palm;Orchid|Net proceeds of £17m, £23.5m and £30m are additions to undisclosed cash positions.|C F|Distinguish a flow from the closing stock.
`);

pack("Red Acre · Fund distributions","Vintage I|Vintage II|Vintage III","irr",`
Single initial contribution|£m=80 100 125
Gross proceeds on wind-up|£m=140 118 185
Exit costs|£m=4 3 5
Years until wind-up|Years=4 3 5
Simple annual preferred return|% of initial contribution=6 5 7
Manager share only above contribution plus preference|%=20 15 25

1|How much simple preference accrues to Vintage III over the fund’s life?|A3*D3*E3/100|£m|Apply the preferred rate without compounding.
2|Which fund exactly covers initial capital and preference after costs?|?Vintage II;Vintage I;Vintage III;None|After costs, the proceeds are £136m, £115m and £180m. The matching thresholds are £99.2m, £115m and £168.75m.|A B C D E|Calculate the capital and simple preference hurdle separately for each vintage.
2|What is the manager’s allocation from Vintage I once exit costs are paid?|(B1-C1-A1*(1+D1*E1/100))*F1/100|£m|Only the surplus is shared.
2|What multiple of invested capital reaches Vintage III investors after all costs and manager allocation?|(B3-C3-(B3-C3-A3*(1+D3*E3/100))*F3/100)/A3|times|Deduct the manager’s portion of excess proceeds before dividing.
2|If Vintage II investors receive all the proceeds net of costs, what is their annualised compound return?|100*(((B2-C2)/A2)^(1/D2)-1)|%|Convert the terminal multiple to a yearly rate.|5;15;3.75
1|Which gross proceeds would leave the Vintage I manager with exactly £5m under this arrangement?|A1*(1+D1*E1/100)+5*100/F1+C1|£m|Gross up the desired fee to find surplus and restore threshold and expenses.
2|Wind-up of Vintage III slips by one year with proceeds and costs fixed. By how much does the manager payment fall if both scenarios still clear the hurdle?|A3*E3*F3/10000|£m|One more simple preference payment reduces the profit pool.
`);
