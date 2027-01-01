import type { Course } from "./lessons.ts";
export const foundations: Record<string, Course["steps"][number]> = {
  accounting: {
    title: "Sales, costs and cash",
    idea: "A business sells things to customers. Revenue is the amount it earns from sales. A cost is what it gives up to make those sales. Subtract costs from revenue to find profit. Cash moves when someone actually pays, which can be later.",
    worked:
      "A bakery sells a £5 loaf today. The ingredients cost £2. Ignoring other costs, it earns £3 profit. If the customer pays tomorrow, the bakery still has £5 to collect.",
    question:
      "A shop sells a chair for £80, payable next week. Its only cost is £50. How much profit does it earn on the sale?",
    options: ["£30", "£0", "£80"],
    answer: 0,
    why: "£80 earned less £50 spent leaves £30. Waiting for the money affects cash collection.",
  },
  valuation: {
    title: "Putting a price on earnings",
    idea: "Valuation means estimating what a business is worth. One starting point is to find the price buyers paid for a similar business and see how large it was compared with a year of earnings. That ratio is called a multiple.",
    worked:
      "A café earns £10,000 a year. Someone pays £60,000 for it. Divide £60,000 by £10,000 to get 6. We write that as 6×, or six pounds of price per pound of annual earnings.",
    question:
      "A similar café earns £12,000. Using the same 6× multiple, what value would you estimate?",
    options: ["£2,000", "£72,000", "£60,000"],
    answer: 1,
    why: "Each pound of earnings carries £6 of value in this comparison. Multiply 12,000 by 6. A café with a shorter lease might deserve a different multiple.",
  },
  investing: {
    title: "Owning a share",
    idea: "A share is a small piece of a company. Its price can change and the company may distribute cash to the owners. That payment is called a dividend. Your gain combines both changes in your wealth.",
    worked:
      "Buy one share for £10. Its value falls to £9 but it pays £2. You now have a £9 share and £2 cash, worth £11 together. You gained £1.",
    question:
      "You paid £8 for a share now worth £8. It paid a 50p dividend. What did you gain?",
    options: ["£0", "50p", "£8.50"],
    answer: 1,
    why: "The share price held steady. The 50p cash payment is the entire gain. £8.50 is the ending wealth.",
  },
  markets: {
    title: "Who is buying from whom",
    idea: "A market brings buyers and sellers together. A dealer offers two prices because they are willing to trade in either direction. The bid is what they will pay you. The offer is what you pay them.",
    worked:
      "A dealer buys a ticket for £18 and sells it for £21. If you want a ticket immediately, you pay £21. Selling it straight back brings in £18. The £3 gap is the spread.",
    question:
      "A dealer quotes £9 bid and £11 offer. You own a ticket and want to sell now. What do you receive?",
    options: ["£11", "£2", "£9"],
    answer: 2,
    why: "You are selling, so the dealer is buying. Use the bid. The £2 difference is the spread.",
  },
  quant: {
    title: "Counting possible outcomes",
    idea: "Probability measures how often an event would happen over many repeats. When every possible outcome has the same chance, divide the number you want by the total number possible. Decide which outcomes are still possible before counting.",
    worked:
      "A bag holds 3 blue counters and 1 green. A random draw has 3 chances out of 4 to give blue. That is 3 ÷ 4 = 0.75, or 75%.",
    question:
      "A box holds 2 red and 6 yellow counters. What is the chance of picking red on one random draw?",
    options: ["25%", "33⅓%", "75%"],
    answer: 0,
    why: "Two of the eight counters are red. Divide 2 by 8. Comparing 2 with just the 6 yellow counters uses the wrong total.",
  },
  consulting: {
    title: "Where a business earns money",
    idea: "A profitability case asks you to explain how much money a business keeps. A variable cost grows with each sale. A fixed cost, such as monthly rent, stays the same over the range you are studying.",
    worked:
      "A bike shop charges £20 per repair and uses £8 of parts. Each repair leaves £12 towards rent. Ten repairs leave £120. After £90 rent, the shop keeps £30.",
    question:
      "A job earns £30 and uses £11 in parts. How much does it leave towards rent?",
    options: ["£19", "£30", "£41"],
    answer: 0,
    why: "Subtract £11 from £30. The £19 left over is called the contribution. Rent comes out of the combined contribution from all jobs.",
  },
  pensions: {
    title: "An income after work",
    idea: "A pension provides money in retirement. In a defined benefit scheme, a formula sets how much income a worker earns. A fraction called the accrual rate tells you how much of the salary used by the scheme one year of work earns.",
    worked:
      "The scheme counts £30,000 of pay. One year earns 1/60 of that pay, so £30,000 ÷ 60 = £500 of yearly retirement income. Two years at the same rate earn £1,000 a year.",
    question:
      "Three years each earn £500 of yearly pension. How much will the member receive each year in retirement?",
    options: ["£500", "£18,000", "£1,500"],
    answer: 2,
    why: "Add three slices of £500. Each slice already represents a full year of income.",
  },
  "life-actuarial": {
    title: "Cover over time",
    idea: "A life policy is an agreement to pay money if a specified event happens while someone is covered. For a benefit payable on death, a person who died in the first year cannot also make a second-year claim. Start each period with the people still covered.",
    worked:
      "100 people start the year. Two die and nobody else leaves. At the next anniversary, 98 people remain covered.",
    question:
      "Of 200 people, 8 leave cover and 2 others die in year one. How many enter year two?",
    options: ["198", "190", "192"],
    answer: 1,
    why: "Remove both groups once. 200 − 8 − 2 = 190. Apply any second-year rate to those 190.",
  },
  "gi-pricing": {
    title: "What a premium pays for",
    idea: "A premium is the price of insurance. A claim is a request for payment after a covered loss. An insurer pools premiums from many customers to pay claims, meet expenses and allow for uncertainty.",
    worked:
      "Ten customers each pay £100. The insurer collects £1,000. Claims of £600 use 60p of each pound, leaving £400 before expenses.",
    question:
      "An insurer receives £500 and pays £200 in claims. What is left before expenses?",
    options: ["£200", "£300", "£700"],
    answer: 1,
    why: "Subtract the £200 paid out from the £500 received. There may still be other costs to meet.",
  },
  "gi-reserving": {
    title: "What is still owed",
    idea: "An accident and the final payment can be months apart. A reserve estimates how much an insurer still expects to pay for losses that have already happened. Keep a running total of the amount paid so far.",
    worked:
      "A repair is expected to cost £900. The insurer has paid £350. On this estimate, it still needs £550 to settle the claim.",
    question:
      "A claim is expected to cost £1,200 in total. £450 has been paid. What amount remains?",
    options: ["£750", "£1,200", "£1,650"],
    answer: 0,
    why: "Subtract payments already made. £450 + £750 reconstructs the expected total of £1,200.",
  },
  "specialty-insurance": {
    title: "How one event can affect many policies",
    idea: "Specialty insurance covers unusual risks such as goods in transit. Exposure is the amount at risk. A single fire can affect several shipments, so where they are and when they are there both matter.",
    worked:
      "Two insured loads worth £3m and £2m share one warehouse overnight. Together they put £5m at risk. A third load already at sea is outside this warehouse event.",
    question:
      "A warehouse contains insured goods worth £8m. The insurer covers one quarter. What is its share at risk?",
    options: ["£2m", "£6m", "£8m"],
    answer: 0,
    why: "One quarter of £8m is £2m. The remaining £6m belongs to other parties in this example.",
  },
  reinsurance: {
    title: "Insurance for an insurer",
    idea: "An insurer can pay another insurer to take on part of a risk. The second company is the reinsurer. Under a proportional agreement each takes a fixed share of a covered claim.",
    worked:
      "A reinsurer takes 30% of a £1,000 claim. It pays £300 to the original insurer, whose own cost after recovery is £700.",
    question:
      "A reinsurer takes 40% of a £500 claim. How much does the original insurer retain?",
    options: ["£200", "£500", "£300"],
    answer: 2,
    why: "The reinsurer takes £200. The original insurer keeps the other 60%, or £300.",
  },
  "health-actuarial": {
    title: "Counting months of cover",
    idea: "Two health plans can have the same number of members but cover them for different lengths of time. One person covered for one month contributes one member-month. Add those months before comparing claim costs.",
    worked:
      "One person is covered all year and a second joins in July. They contribute 12 + 6 = 18 member-months.",
    question:
      "Four people have cover for three months each. How much exposure is that?",
    options: ["12 member-months", "4 member-months", "7 member-months"],
    answer: 0,
    why: "Count three months for each of four people. Exposure is 4 × 3 = 12.",
  },
  "capital-actuarial": {
    title: "A buffer for unexpected losses",
    idea: "An insurer estimates what it owes. The value left after those obligations are deducted from its assets provides a cushion if claims turn out worse than expected. Some exercises limit which resources count towards that cushion.",
    worked:
      "An insurer has £120m of assets and £100m of obligations. Its cushion is £20m. An unexpected £6m increase in obligations reduces that to £14m.",
    question:
      "Assets are £90m and obligations are £75m. What is the cushion before any limits?",
    options: ["£75m", "£15m", "£165m"],
    answer: 1,
    why: "Deduct £75m from £90m. Adding the figures would count money already needed for obligations.",
  },
  law: {
    title: "Reading a promise",
    idea: "A contract records what people agree to do. A clause is one part of it. Read a clause by identifying who acts, what they must do and when the clock starts.",
    worked:
      "A shop promises to reply within two hours of receiving a complaint. A complaint arrives at 9 am. A 10 am reply meets the promise even if the customer still needs a refund.",
    question:
      "The shop promises a reply within two hours. Which action does that wording require?",
    options: [
      "Issuing a refund",
      "Sending a response",
      "Resolving the complaint",
    ],
    answer: 1,
    why: "The verb is reply. A refund or resolution would require a further promise.",
  },
  disputes: {
    title: "A fact and its source",
    idea: "When two accounts differ, separate the statement someone makes from the record that might support it. A timestamp can tell you when one event occurred without establishing everything that happened around it.",
    worked:
      "A driver says a parcel arrived at noon. A scanner recorded the parcel at the gate at 12.08. The scan fixes the gate scan time. The driver might have been waiting earlier.",
    question: "Which record best establishes when someone signed for a parcel?",
    options: [
      "The dated signature receipt",
      "The planned route",
      "The dispatch notification",
    ],
    answer: 0,
    why: "The receipt records the event in question. A route describes a plan and dispatch happens earlier.",
  },
  "corporate-law": {
    title: "Pieces of a company",
    idea: "A share represents part of a company. With identical shares, ownership is the number held divided by all shares in issue. When one owner sells existing shares, those pieces change hands.",
    worked:
      "A company has 100 shares. Jo buys 20 from Pat, so Jo owns 20% and the total is still 100.",
    question:
      "A buyer acquires 15 of 60 existing equal shares. What fraction do they own?",
    options: ["One fifth", "One third", "One quarter"],
    answer: 2,
    why: "15 ÷ 60 = 1/4. There are still 60 shares because none were created.",
  },
  "public-law": {
    title: "Checking a public decision",
    idea: "A public body such as a council makes decisions affecting the community. A consultation invites views before a decision. A useful first step is to compare the process the body announced with the record of what happened.",
    worked:
      "A council promises two meetings before a vote. The minutes show one meeting on Monday and another after Friday’s vote. Only the Monday meeting counts towards that promise.",
    question: "What would best establish the order of the meetings and vote?",
    options: [
      "The number of councillors",
      "Dated meeting and voting records",
      "The cost of the meetings",
    ],
    answer: 1,
    why: "The issue is timing. Arrange the dated records in order before considering what the gap means.",
  },
  "banking-law": {
    title: "Borrowing with conditions",
    idea: "A borrower receives money from a lender and agrees to repay it. A covenant is a promise in their agreement. A financial covenant can set a limit that is checked on a stated date.",
    worked:
      "A fictional loan requires at least £20,000 cash at year end. The borrower has £23,000 then, leaving £3,000 above the threshold.",
    question: "Which figure tests a year-end cash requirement?",
    options: [
      "Annual sales",
      "Cash on the specified date",
      "The original loan amount",
    ],
    answer: 1,
    why: "The agreement names both the measure and the date. Sales include money that might still be owed.",
  },
  "private-equity-law": {
    title: "Paying for a purchase",
    idea: "A private equity fund invests money in businesses. A purchase can use both borrowed money and money from the investors, called equity. The total funding must cover the price and any fees.",
    worked:
      "A fund pays £30m for a company with £18m of borrowing and £12m of investor money. The two sources add to the purchase price.",
    question:
      "A deal costs £10m and a bank lends £6m. How much equity fills the gap?",
    options: ["£6m", "£4m", "£16m"],
    answer: 1,
    why: "The buyer needs £10m in total. Subtract the £6m already funded by borrowing.",
  },
  "competition-law": {
    title: "Defining a market",
    idea: "Market share measures a seller’s part of all sales in a chosen group. Which products customers would switch to affects which competitors belong in the comparison.",
    worked:
      "A stall sells 20 of 100 sandwiches at a station. Its share of sandwiches is 20%. Including 100 salads changes the denominator and reduces its share of these lunches to 10%.",
    question:
      "Which evidence best helps decide if salads compete with sandwiches?",
    options: [
      "The colour of the packaging",
      "What customers buy when sandwiches sell out",
      "Staff shift lengths",
    ],
    answer: 1,
    why: "Actual switching gives a clue about alternatives. A share figure depends on how those alternatives are grouped.",
  },
  "ip-law": {
    title: "Permission to use creative work",
    idea: "A licence describes what someone may do with a work. Separate the owner, the permitted use and the time period. A royalty is a payment tied to use or sales.",
    worked:
      "An illustrator permits a picture on 500 printed menus for a £50 fee. A website banner is a different use and needs a separate check.",
    question: "Which use is clearly described in this example?",
    options: [
      "Posting a website banner",
      "Printing 400 menus",
      "Selling illustrated shirts",
    ],
    answer: 1,
    why: "400 printed menus fall within the stated use and quantity. The other uses are outside the description.",
  },
  "employment-law": {
    title: "Working time and benefits",
    idea: "A benefit is something provided alongside pay. Pro rata means in proportion. Start with the full-time amount and apply the share of a full working week specified by the exercise.",
    worked:
      "A fictional employer gives a £100 monthly travel allowance for five days each week. Its rule gives someone working three days £100 × 3/5 = £60.",
    question: "What would the same rule give for two days a week?",
    options: ["£20", "£60", "£40"],
    answer: 2,
    why: "Two days are two fifths of the five-day reference week. Multiply £100 by 2/5.",
  },
  "property-law": {
    title: "The cost of occupying a building",
    idea: "A lease lets someone use a property for a period. Rent is the payment for that use. A rent-free period reduces the number of months the occupier pays for.",
    worked:
      "Rent is £1,000 a month for twelve months. Two rent-free months leave ten payments and a total of £10,000 before other charges.",
    question: "At £500 per month, what does a year cost with one month free?",
    options: ["£6,000", "£5,500", "£500"],
    answer: 1,
    why: "Eleven paid months at £500 each cost £5,500. The occupier still has twelve months of use.",
  },
  "privacy-law": {
    title: "Tracing a record",
    idea: "A record is one stored entry. A person can have several records in different systems. Draw the route from collection to storage before adding up the people affected.",
    worked:
      "A shop has 30 customer names on a mailing list and 20 in a delivery file. Ten appear in both. There are 50 entries but only 40 distinct people.",
    question:
      "Two files each list the same 12 people once. How many distinct people are represented?",
    options: ["24", "12", "6"],
    answer: 1,
    why: "Each person appears twice. Count the individuals once even though there are 24 records.",
  },
  "restructuring-law": {
    title: "When cash runs short",
    idea: "A company can have bills due before its customers pay. A shortfall is the difference between cash due out and cash actually available by the deadline. A creditor is someone the business owes money to.",
    worked:
      "£9,000 is due on Friday and the business has £7,000. A £4,000 receipt on Monday arrives too late. Friday’s gap is £2,000.",
    question:
      "What is the immediate gap if £8,000 is due today and £5,000 is available?",
    options: ["£3,000", "£5,000", "£13,000"],
    answer: 0,
    why: "£8,000 due less £5,000 available leaves £3,000 to find by today.",
  },
  arbitration: {
    title: "Preparing a hearing",
    idea: "In arbitration the parties ask a private decision-maker or panel to resolve a dispute. A hearing gives each side time to present evidence and respond. A timetable needs to allow for breaks and questions.",
    worked:
      "A hearing lasts two hours. A 20-minute break and ten minutes for introductions leave 90 minutes, or 45 each if shared equally.",
    question: "How much time remains from 90 minutes after a 15-minute break?",
    options: ["75 minutes", "45 minutes", "105 minutes"],
    answer: 0,
    why: "The break uses part of the original 90 minutes. Subtract it before dividing time between participants.",
  },
  civil: {
    title: "From a drawing to an area",
    idea: "A road has a length and a width. Its surface area tells you how much ground must be covered. For a rectangle, use the same units on both sides and multiply them.",
    worked:
      "A path 10 metres long and 2 metres wide covers 20 square metres. At £5 per square metre the surface costs £100.",
    question: "A rectangular path measures 12 m by 3 m. What is its area?",
    options: ["15 m²", "36 m²", "30 m²"],
    answer: 1,
    why: "Each metre along the path contains three square metres. Twelve strips give 12 × 3 = 36 m².",
  },
  mechanical: {
    title: "Counting turns",
    idea: "Stick a dot on a wheel. Each time the dot comes all the way back it completes one revolution. Revolutions per minute, or rpm, tell you how many full turns happen in 60 seconds.",
    worked:
      "A wheel turning steadily at 120 rpm completes 120 turns in 60 seconds. Divide by 60 to get two turns per second. Engineers also measure a turn as 2π radians, just as they measure it as 360 degrees.",
    question: "At a steady 180 rpm, how many turns happen each second?",
    options: ["3", "30", "180"],
    answer: 0,
    why: "One minute contains 60 seconds, so 180 ÷ 60 = 3. Each of those three turns is a full circle.",
  },
  electrical: {
    title: "Voltage, current and resistance",
    idea: "Current is the flow of electric charge, measured in amps. Voltage is the energy transferred per unit of charge. Resistance measures how much a component opposes that flow. For an ideal resistor, divide volts by resistance in ohms to get amps.",
    worked:
      "Across a 3 ohm resistor, 6 volts produces 6 ÷ 3 = 2 amps. The symbols V, Ω and A mean volts, ohms and amps.",
    question: "What current flows through a 4 Ω resistor with 12 V across it?",
    options: ["3 A", "48 A", "8 A"],
    answer: 0,
    why: "Divide 12 volts by 4 ohms. Higher resistance reduces current at a fixed voltage.",
  },
  chemical: {
    title: "Following material through a process",
    idea: "Draw an imaginary box around a tank. Anything entering adds mass and anything leaving removes mass. The difference is the change in what the tank holds.",
    worked:
      "During one hour 40 kg enters and 35 kg leaves. The amount inside rises by 5 kg. At steady state the amount inside stays constant.",
    question:
      "If the amount inside stays constant and 12 kg enters in one hour, how much must leave?",
    options: ["12 kg", "0 kg", "24 kg"],
    answer: 0,
    why: "A steady total means the amount leaving exactly replaces the amount arriving.",
  },
  aerospace: {
    title: "Building a scale model",
    idea: "A scale model keeps the proportions of a larger object. A half-scale model halves each length. A surface has two dimensions, so its area changes twice by the scale factor.",
    worked:
      "A rectangular wing 4 m long and 2 m wide has area 8 m². At half scale the wing measures 2 m by 1 m, giving 2 m².",
    question:
      "If every length doubles, what happens to the area of a similar wing?",
    options: ["It doubles", "It increases eightfold", "It quadruples"],
    answer: 2,
    why: "Both length and width double. The area therefore changes by 2 × 2 = 4.",
  },
  "systems-engineering": {
    title: "Describing success",
    idea: "A system has parts that must work together. A requirement states what the complete system must do. A useful test tells two observers how to decide whether it passed.",
    worked:
      "Replace “the app feels fast” with “at 20 requests per second, every response arrives within one second”. A tester can now measure load and response time.",
    question: "Which statement gives a measurable pass rule?",
    options: [
      "Files feel quick to open",
      "The design is efficient",
      "All 10 test files open in under 2 seconds each",
    ],
    answer: 2,
    why: "The first statement identifies the sample, the measurement and the limit. Anyone repeating the test knows what to count.",
  },
  nuclear: {
    title: "From a requirement to evidence",
    idea: "An assurance team checks that a claim has supporting evidence. A requirement is a condition to be met. A traceability record links that condition to the document or test that supports it.",
    worked:
      "An audit covers ten records. Eight have current approvals and two are waiting for review. Current evidence coverage is 8 ÷ 10 = 80%. That figure measures paperwork coverage only.",
    question: "Which item helps a reviewer trace an approval?",
    options: [
      "A dated record linked to the requirement",
      "The number of pages in a folder",
      "A project nickname",
    ],
    answer: 0,
    why: "The link identifies what was reviewed. The date lets the reviewer check whether the approval is current.",
  },
  energy: {
    title: "Power and energy",
    idea: "Power tells you how fast energy is transferred. Energy tells you how much was transferred in total. A kilowatt is a unit of power. A kilowatt-hour is the energy supplied by one kilowatt for one hour.",
    worked:
      "A machine drawing 2 kW for three hours uses 2 × 3 = 6 kWh. If it runs for half as long it uses half as much.",
    question: "How much energy does a steady 4 kW output deliver in two hours?",
    options: ["2 kWh", "6 kWh", "8 kWh"],
    answer: 2,
    why: "Multiply the rate, 4 kW, by the duration, 2 hours. The result is 8 kWh.",
  },
  environmental: {
    title: "Turning rainfall into volume",
    idea: "Rainfall depth says how high water would stand on a level surface. A millimetre of rain spread over one square metre gives one litre before any losses.",
    worked:
      "5 mm falling on a 10 m² roof gives 50 litres. If half runs into a tank, the tank collects 25 litres.",
    question: "How much falls on a 20 m² roof in 3 mm of rain, before losses?",
    options: ["60 litres", "23 litres", "6 litres"],
    answer: 0,
    why: "Each square metre receives three litres. Multiply by the 20 square metres of roof.",
  },
  robotics: {
    title: "The time between measurements",
    idea: "A sensor measures something such as position. Each reading is a sample. The sample rate tells you how many readings arrive in one second. Divide one second by the rate to find the gap between equally spaced readings.",
    worked:
      "A sensor producing ten readings a second gives a new one every 0.1 seconds. One second is 1,000 milliseconds, so the gap is 100 milliseconds.",
    question:
      "A sensor gives 20 evenly spaced readings per second. What is the gap?",
    options: ["20 ms", "200 ms", "50 ms"],
    answer: 2,
    why: "Divide 1,000 milliseconds by 20. More frequent readings mean a shorter gap.",
  },
  materials: {
    title: "Mass for a given size",
    idea: "Density is mass divided by volume. Volume describes how much space a part occupies. Two parts can fill the same space but weigh different amounts because their materials have different densities.",
    worked:
      "A sample occupying 5 cm³ has a mass of 20 g. Each cubic centimetre has a mass of 4 g. Its density is 4 g/cm³.",
    question: "A 10 cm³ block has a mass of 30 g. What is its density?",
    options: ["20 g/cm³", "3 g/cm³", "300 g/cm³"],
    answer: 1,
    why: "Distribute the 30 grams over ten cubic centimetres. The result is 3 grams per cubic centimetre.",
  },
  automotive: {
    title: "Comparing energy use",
    idea: "A longer journey can use more energy even in a more efficient car. To compare journeys fairly, express both as the energy used over the same distance.",
    worked:
      "A car uses 8 kilowatt-hours of energy over 50 km. At the same rate it would use 16 kWh over 100 km.",
    question: "A car uses 6 kWh in 30 km. How much does it use per kilometre?",
    options: ["5 kWh", "0.2 kWh", "2 kWh"],
    answer: 1,
    why: "Divide 6 kWh by 30 km. Reversing that division gives kilometres per kilowatt-hour.",
  },
  structural: {
    title: "How a load reaches its supports",
    idea: "A load is a force on a structure. A support pushes back with a force called a reaction. In a simple stationary model the upward forces balance the downward forces.",
    worked:
      "A weightless beam carries a centred 100 newton load. Identical supports at the ends share it equally, each pushing up with 50 newtons.",
    question:
      "A centred 80 N load is shared equally by two supports. What does each carry?",
    options: ["80 N", "40 N", "160 N"],
    answer: 1,
    why: "Both reactions together must equal 80 N. Symmetry gives each half of the total.",
  },
  electronics: {
    title: "Counting data",
    idea: "A bit can hold a zero or a one. Eight bits make a byte. When a device records a reading, the number of bits used for that reading sets how much storage it needs.",
    worked:
      "A 16-bit reading takes 2 bytes. Ten readings take 20 bytes if the device stores nothing else.",
    question: "How many bytes hold four 16-bit readings with no extra data?",
    options: ["64 bytes", "2 bytes", "8 bytes"],
    answer: 2,
    why: "Four readings contain 64 bits. Divide by eight to convert bits to bytes.",
  },
  manufacturing: {
    title: "Usable output",
    idea: "A factory counts everything produced, then checks which items meet its specification. Yield is the fraction that pass. Throughput measures the number completed per unit of time.",
    worked:
      "A line makes 50 units in one hour. Five fail inspection. It delivers 45 usable units that hour, with a yield of 45 ÷ 50 = 90%.",
    question: "A line makes 80 parts and rejects 8. How many are usable?",
    options: ["72", "88", "8"],
    answer: 0,
    why: "Subtract rejects once. Those 72 parts represent 90% of the original 80.",
  },
  naval: {
    title: "Energy over a voyage",
    idea: "A vessel uses different amounts of power while travelling and waiting in port. Power is the rate of energy use. Multiply kilowatts by hours to get kilowatt-hours, then add the energy for each stage.",
    worked:
      "Travel at 10 kW for two hours uses 20 kWh. Waiting at 2 kW for one hour adds 2 kWh, making 22 kWh in total.",
    question:
      "A vessel uses 6 kW for three hours. How much energy does that stage require?",
    options: ["9 kWh", "2 kWh", "18 kWh"],
    answer: 2,
    why: "Multiply 6 by 3. The stage lasts three hours, so it consumes three times the energy of one hour.",
  },
};
