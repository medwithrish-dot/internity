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
