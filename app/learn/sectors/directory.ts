export type Sector = "law" | "engineering";
export const routeNames = {
  insight: "Insight & work experience",
  vacation: "Vacation scheme",
  contract: "Training contract",
  internship: "Internship",
  placement: "Industrial placement",
  graduate: "Graduate scheme",
};
export type Route = keyof typeof routeNames;
export type Employer = {
  name: string;
  routes: Route[];
  sources: string[];
  process: string;
  task: string;
  career: string;
};
export const directory: Record<Sector, Employer[]> = {
  law: [
    {
      name: "Arnold & Porter",
      career: "disputes",
      routes: ["vacation", "contract"],
      sources: [
        "https://www.arnoldporter.com/en/careers/law-students-trainee-solicitors/london-trainees",
      ],
      process:
        "Look at the spring vacation scheme and training contract routes. For the London application, prepare an example of taking responsibility for a team outcome.",
      task: "Brief a client on conflicting statements from two witnesses. What would you verify first?",
    },
    {
      name: "Orrick, Herrington & Sutcliffe",
      career: "corporate-law",
      routes: ["vacation", "contract"],
      sources: [
        "https://www.orrick.com/careers/global-locations/careers-in-the-UK/london-office-read-more",
      ],
      process:
        "The London route runs through the vacation scheme. Shortlisted applicants can face a written problem and a group task at the assessment centre.",
      task: "Agree a shortlist of investors for a start-up and explain your ranking when a founder challenges it.",
    },
    {
      name: "Reed Smith",
      career: "law",
      routes: ["vacation", "contract"],
      sources: [
        "https://www.reedsmith.com/join-us/united-kingdom/early-careers/",
        "https://www.reedsmith.com/join-us/united-kingdom/vacation-schemes/",
      ],
      process:
        "Compare the vacation scheme and trainee routes. Check the degree year requested for your subject and which selection exercises apply to that route.",
      task: "Write a short recommendation on whether a freight client should offer a discount after a delay.",
    },
    {
      name: "Dechert LLP",
      career: "private-equity-law",
      routes: ["vacation", "contract"],
      sources: [
        "https://www.dechert.com/careers/london-training-programme.html",
      ],
      process:
        "London recruits trainees through its winter and spring vacation schemes. Start with the online form and prepare for research and drafting work on the scheme.",
      task: "A buyer has discovered a late cost increase. Draft a note identifying what needs to change in the investment case.",
    },
    {
      name: "A&O Shearman",
      routes: ["insight", "vacation", "contract"],
      sources: [
        "https://careers.aoshearman.com/en/london-vacation-schemes",
        "https://careers.aoshearman.com/en-gb/london-first-year-programme",
      ],
      process:
        "The first-year programme spans two insight days. The London vacation scheme assessment day has two individual interviews. One involves reading a commercial brief and presenting your analysis. Check the intake and degree year for each season.",
      task: "Give a one-minute recommendation for a retailer weighing a rent rise against relocation costs. Name the figure that could change your mind.",
      career: "corporate-law",
    },
    {
      name: "Addleshaw Goddard",
      routes: ["vacation"],
      career: "corporate-law",
      process:
        "Placement candidates invited to an assessment centre can expect proofreading, a group task, a briefing exercise and an interview with a partner.",
      task: "A draft sale agreement says £80,000 on its first page and £88,000 in a schedule. Write a two-line query and describe what you would check before any change.",
      sources: [
        "https://earlycareers.addleshawgoddard.com/careers/placement-schemes-internships/",
      ],
    },
    {
      name: "Akin",
      routes: ["vacation", "contract"],
      career: "restructuring-law",
      process:
        "The UK student page describes an untimed online assessment for eligible applicants. The vacation scheme offers an interview for the training programme at the end.",
      task: "A supplier wants payment now but cash is tied up in stock. Present a timeline with two ways to close the gap and one risk for each.",
      sources: ["https://www.akingump.com/en/careers/uk-students"],
    },
    {
      name: "Ardian",
      routes: ["internship"],
      career: "private-equity-law",
      process:
        "Trackr lists an in-house legal internship. The July 2027 entry requests a CV and lists no cover letter or written answers. Confirm office and interview stages in the advert.",
      task: "Prepare a fund due diligence tracker with one owner, deadline and missing document per open item.",
      sources: [
        "https://app.the-trackr.com/programme/oyn57pctsp/legal-intern-july-2027",
      ],
    },
    {
      name: "Baker McKenzie",
      routes: ["vacation", "contract"],
      sources: [
        "https://uk-graduates.bakermckenzie.com/support/application-process/",
      ],
      process:
        "After the form, the firm describes reasoning and judgement tests, a recorded interview and a London assessment day with a group task and a case interview.",
      task: "Summarise two competing ideas from your group before suggesting a criterion for choosing between them.",
      career: "corporate-law",
    },
    {
      name: "Bird & Bird",
      routes: ["insight", "vacation", "contract"],
      sources: [
        "https://www.gradcracker.com/hub/890/bird-and-bird/additional-content/4628/recruitment-process",
        "https://app.the-trackr.com/programme/wd5jitpnc0/flying-start-programme",
      ],
      process:
        "Gradcracker lists Watson Glaser for both scheme and direct routes. It describes a recorded interview and virtual centre for vacation applicants, versus a phone interview and in-person centre for direct applicants. Trackr also lists Flying Start.",
      task: "Practise separating what a passage explicitly states from a plausible explanation, then give a concise spoken answer.",
      career: "law",
    },
    {
      name: "Burges Salmon",
      routes: ["vacation", "contract"],
      sources: [
        "https://www.burges-salmon.com/join-us/emerging-talent/trainee-application-and-faqs/",
      ],
      process:
        "The firm starts with an online simulation of work and invites selected applicants to an assessment centre. Its scheme can lead to a training contract interview. Degree year requirements differ for law and non-law students.",
      task: "Think of a time you spotted a deadline risk and raised it early. What did the person you told need to know?",
      career: "law",
    },
    {
      name: "Cleary Gottlieb",
      routes: ["vacation", "contract"],
      career: "competition-law",
      process:
        "The firm describes an online interview with a training principal and senior associate, followed for selected applicants by an in-person assessment day.",
      task: "A merger removes one of three local providers. What evidence would show customers can switch to alternatives?",
      sources: [
        "https://www.clearygottlieb.com/locations/london/legal-landing-page/opportunities-and-application-information",
      ],
    },
    {
      name: "Clifford Chance",
      routes: ["insight", "contract"],
      sources: [
        "https://jobs.cliffordchance.com/training-contract-london",
        "https://jobs.cliffordchance.com/spark",
      ],
      process:
        "The London training contract route includes an immersive assessment, Watson Glaser, recorded interview and assessment day. SPARK is a separate early undergraduate route with a shadowing week.",
      task: "Underline every absolute word in a brief. Explain what would disprove a claim that all suppliers need approval.",
      career: "corporate-law",
    },
    {
      name: "CMS",
      routes: ["contract"],
      sources: [
        "https://cmsemergingtalent.com/programmes/england-wales-ni/training-contract/",
      ],
      process:
        "The England, Wales and Northern Ireland route includes critical thinking, recorded video and an assessment day. Successful applicants join CMS Academy before starting their direct training contract.",
      task: "Describe a client decision where a change in electricity prices could alter two different contract terms.",
      career: "law",
    },
    {
      name: "Cooley",
      routes: ["vacation"],
      career: "privacy-law",
      process:
        "The UK trainee page describes a virtual Bright Apply interview as part of the process. The spring and summer programmes lead into trainee selection.",
      task: "A start-up plans to share user information with an analytics supplier. Sketch the data flow and flag the missing terms.",
      sources: ["https://www.cooley.com/careers/uk-trainees/"],
    },
    {
      name: "Covington & Burling",
      routes: ["vacation", "contract"],
      career: "privacy-law",
      process:
        "The London vacation scheme describes online judgement and video tasks, followed by an assessment day with a written exercise, group activity and interview with two senior lawyers. Scheme participants are assessed for training.",
      task: "Two sponsors want different launch dates for a new product. Write a short update, then decide which missing fact to raise first in a group discussion.",
      sources: [
        "https://www.cov.com/en/careers/lawyers/london/our-opportunities/vacation-schemes",
      ],
    },
    {
      name: "Davis Polk",
      routes: ["contract"],
      career: "banking-law",
      process:
        "The London training programme includes an in-office assessment day. The practice description covers finance, acquisitions and restructuring. Prepare a question about how trainees rotate.",
      task: "A loan matures a month before a sale closes. Identify the timing gap and explain one possible way to bridge it.",
      sources: [
        "https://www.davispolk.com/careers/law-students-trainees/london",
      ],
    },
    {
      name: "Debevoise & Plimpton",
      routes: ["vacation", "contract"],
      career: "arbitration",
      process:
        "The London process describes open days before vacation scheme selection. It recruits trainees through its vacation schemes. Check the current eligibility window.",
      task: "Two witnesses disagree on delivery. Prepare a chronology that flags exactly what the documents prove.",
      sources: ["https://www.debevoise.com/careers/london"],
    },
    {
      name: "Dentons",
      routes: ["vacation", "contract"],
      career: "law",
      process:
        "The UK early careers guide describes an application form, an online assessment, an interview and an assessment centre. Check the programme and office you are applying for.",
      task: "A retailer wants to open a second shop. Ask two questions about timing and two about the risks of committing to a lease.",
      sources: ["https://ukime-earlycareers.dentons.com/p/11"],
    },
    {
      name: "DLA Piper",
      routes: ["vacation"],
      sources: [
        "https://careers.dlapiper.com/early-careers/europe/uk/summer-internship.html",
      ],
      process:
        "The UK summer internship starts with an unscored job preview before applying. The process includes an online assessment. Interns are assessed for the Future Lawyers Pathway in their host office.",
      task: "Pick an office and identify a local client problem that might need colleagues in another country.",
      career: "law",
    },
    {
      name: "DMH Stallard",
      routes: ["contract"],
      sources: [
        "https://www.dmhstallard.com/careers/training-contracts/",
        "https://app.the-trackr.com/programme/3vs17rcjah/training-contract-2027",
      ],
      process:
        "The trainee application asks for an online form, CV and covering letter. The firm sets separate word limits for its questions.",
      task: "Give each answer one distinct example. Check that the evidence in your CV supports the claims in the letter.",
      career: "law",
    },
    {
      name: "Freshfields",
      routes: ["insight", "vacation", "contract"],
      sources: [
        "https://www.freshfields.com/en/your-career/united-kingdom/early-careers/first-years-insight-scheme",
        "https://www.freshfields.com/en/your-career/united-kingdom/early-careers/vacation-schemes",
        "https://www.freshfields.com/en/your-career/united-kingdom/early-careers/trainee-associate-program",
      ],
      process:
        "First-year students can explore a two-day insight scheme. Check vacation scheme eligibility separately. The Trainee Associate Programme accepts direct applications, including from non-law students. Selection includes an assessment centre and applications can close early.",
      task: "Compare the client’s commercial objective with the legal question you would put to a supervisor.",
      career: "corporate-law",
    },
    {
      name: "Gibson Dunn",
      routes: ["vacation"],
      career: "disputes",
      process:
        "A previous London recruitment FAQ described online strengths and judgement exercises followed by interviews with recruitment and lawyers. Recheck the format for your year.",
      task: "A manager asks for a chronology today. Three documents remain unverified. Explain your first action and draft the update.",
      sources: [
        "https://www.gibsondunn.com/wp-content/uploads/2024/09/London-Graduate-Recruitment-2024-2025-FAQs.pdf#page=1",
      ],
    },
    {
      name: "Goodwin",
      routes: ["vacation", "contract"],
      career: "ip-law",
      process:
        "The UK FAQ says the assessment process is shared by the vacation and direct trainee routes. Be ready to explain why you chose that route and office.",
      task: "A buyer values a technology business for software written by contractors. Prepare three evidence requests.",
      sources: [
        "https://www.goodwinlaw.com/en/careers-pages/early-careers-in-the-united-kingdom/frequently-asked-questions",
      ],
    },
    {
      name: "Government Legal Profession",
      routes: ["contract"],
      sources: [
        "https://www.gov.uk/guidance/government-legal-service-gls-legal-trainee-scheme-how-to-apply--2",
      ],
      process:
        "The Legal Trainee Scheme describes situational judgement, verbal reasoning and critical reasoning tests, followed by video interview and assessment centre. Check the calendar for separate cut-offs.",
      task: "Explain a public service change to a non-specialist. Name one group it could disadvantage and what evidence you would seek.",
      career: "public-law",
    },
    {
      name: "HCR Law",
      routes: ["vacation"],
      sources: ["https://www.hcrlaw.com/vacation-schemes/"],
      process:
        "The firm offers a vacation scheme to explore its work before applying for a training contract. Check the listed office and the separate training contract instructions.",
      task: "Draft an accurate chronology from a fictional client email and separate contested statements from agreed dates.",
      career: "disputes",
    },
    {
      name: "Hogan Lovells",
      routes: ["vacation", "contract"],
      sources: ["https://ukearlycareers.hlc.com/contact-us/faq"],
      process:
        "The firm suggests its direct route to candidates with relevant professional experience. Its FAQ explains how Lift Off applicants are also considered for a spring or summer scheme.",
      task: "Describe one workplace decision that taught you how professional advisers balance speed with accuracy.",
      career: "law",
    },
    {
      name: "HSF Kramer",
      routes: ["vacation"],
      sources: [
        "https://careers.hsfkramer.com/global/en/uk/early-careers/faqs",
      ],
      process:
        "The UK route normally runs through vacation schemes, with an online test, application review and assessment centre. Contact the firm about exceptional circumstances if attendance is difficult.",
      task: "Choose a business dispute and trace one possible cost beyond paying damages. How would you check your assumption?",
      career: "disputes",
    },
    {
      name: "Joelson",
      routes: ["vacation"],
      career: "law",
      process:
        "The recruitment team screens summer scheme applications and contacts shortlisted applicants. The scheme page explains feedback for candidates reaching interview.",
      task: "A small business is about to sign its first distribution agreement. Ask how exclusivity would affect existing direct sales.",
      sources: ["https://careers.joelsonlaw.com/pages/summer-vacation-scheme"],
    },
    {
      name: "Jones Day",
      routes: ["vacation"],
      career: "disputes",
      process:
        "The UK office screens, interviews and offers vacation places on a rolling basis. Confirm year eligibility and leave time to check the application before submission.",
      task: "A client asks for urgent advice before you have read the exhibits. Draft a short acknowledgement and plan the checks.",
      sources: ["https://www.jonesday.com/en/careers/locations/united-kingdom"],
    },
    {
      name: "Kingsley Napley",
      routes: ["insight"],
      sources: [
        "https://www.kingsleynapley.co.uk/careers/early-careers/work-experience/",
        "https://app.the-trackr.com/programme/eqv08cs2fn/work-experience-1",
      ],
      process:
        "The firm’s published work experience example includes a week of exposure and a final mock group exercise. Check the next intake and eligibility before planning around it.",
      task: "Practise bringing a quieter person into a discussion without putting them on the spot.",
      career: "disputes",
    },
    {
      name: "Kirkland & Ellis",
      routes: ["insight", "vacation", "contract"],
      sources: [
        "https://ukgraduate.kirkland.com/your-application/",
        "https://app.the-trackr.com/company/kirkland-ellis",
      ],
      process:
        "ACCELERATE explores private equity work. Eligibility depends on subject and course length. Trackr also lists vacation and trainee opportunities. Confirm the intake on the firm’s page.",
      task: "A buyer wants to acquire a business quickly. List three checks you would prioritise and why delay might be costly.",
      career: "corporate-law",
    },
    {
      name: "Latham & Watkins",
      routes: ["vacation", "insight"],
      career: "banking-law",
      process:
        "The form covers academics, work and activities. The vacation scheme selection includes an interview, written work and a presentation.",
      task: "A borrower wants to expand abroad. Write three questions for the finance director and defend the most important one in a minute.",
      sources: [
        "https://www.lwcareers.com/en/beginning-your-legal-career/united-kingdom/how-to-apply",
      ],
    },
    {
      name: "Linklaters",
      routes: ["insight", "vacation", "contract"],
      sources: [
        "https://www.linklaters.com/en/careers/early-careers/your-application",
      ],
      process:
        "Its online assessment records time on critical reasoning. Pathfinder and Making Links finish with a phone or video interview. The trainee assessment centre includes a written case followed by competency and commercial interviews.",
      task: "Write a five-line briefing, then describe a personal example of persuading someone with evidence.",
      career: "corporate-law",
    },
    {
      name: "Macfarlanes",
      routes: ["insight", "contract"],
      sources: [
        "https://www.macfarlanes.com/join-us/early-careers/training-programme/",
        "https://www.macfarlanes.com/join-us/early-careers/first-year-insight-scheme/",
      ],
      process:
        "The training programme includes scenario questions, a second simulation in a project team and an in-person written exercise for shortlisted applicants. First Year Insight starts with a form and online scenarios.",
      task: "Prioritise three emails by client impact and deadline. Say who needs a progress update while you handle the first.",
      career: "law",
    },
    {
      name: "Milbank",
      routes: ["vacation", "contract"],
      career: "banking-law",
      process:
        "Use the London online form for a vacation scheme. It asks about the traditional or leveraged finance training route. Compare what you would learn on each.",
      task: "Explain how an interest rate change could affect a business acquired with substantial debt.",
      sources: ["https://www.milbank.com/en/careers/london/faqs.html"],
    },
    {
      name: "Mills & Reeve",
      routes: ["vacation"],
      sources: [
        "https://www.mills-reeve.com/careers/emerging-talent-be-part-of-it/placement-schemes-and-training-contracts/",
        "https://app.the-trackr.com/company/mills-reeve",
      ],
      process:
        "The firm recruits trainees through summer vacation schemes. It describes a short application form, a blended online assessment and an in-person assessment centre.",
      task: "Choose two different practice areas you would like to try. Explain what a single business client might need from both.",
      career: "law",
    },
    {
      name: "Mishcon de Reya",
      routes: ["vacation"],
      sources: [
        "https://www.mishcon.com/graduates/faqs",
        "https://app.the-trackr.com/programme/2nzovkyy0o/vacation-scheme-spring-2027",
      ],
      process:
        "The published route runs through the vacation scheme. Candidates can be considered for a training contract interview afterwards. The FAQ distinguishes law and non-law eligibility.",
      task: "Practise reporting what you finished on a task, what is uncertain and the next decision you need from the supervisor.",
      career: "disputes",
    },
    {
      name: "Morrison Foerster",
      routes: ["vacation", "contract"],
      career: "privacy-law",
      process:
        "Applicants seeking the London trainee programme are directed to the vacation scheme first. Check the current form, dates and how the trainee committee assesses the scheme.",
      task: "Compare a supplier’s deletion promise with its backup schedule and prepare a precise question for the technical lead.",
      sources: ["https://careers.mofo.com/london-trainee-programme"],
    },
    {
      name: "Norton Rose Fulbright",
      routes: ["vacation"],
      sources: [
        "https://www.nortonrosefulbright.com/en-gb/graduates/your-application-journey",
      ],
      process:
        "The application guide describes Arctic Shores tasks, a recorded Willo interview and an assessment day. Check the competencies and programme-specific instructions.",
      task: "Record an answer about making a decision under uncertainty. Include the information you checked before acting.",
      career: "law",
    },
    {
      name: "Osborne Clarke",
      routes: ["vacation", "contract"],
      sources: ["https://join.osborneclarke.com/apply"],
      process:
        "After the application, the firm describes verbal and deductive reasoning tests, a virtual commercial interview and an in-person assessment centre.",
      task: "List the facts that a conclusion needs, then look for one possible counterexample before deciding it follows.",
      career: "law",
    },
    {
      name: "Paul Hastings",
      routes: ["insight", "contract"],
      career: "banking-law",
      process:
        "The UK page distinguishes a summer workshop from training contract applications. It says the 2029 contract applications are considered after the deadline. Check the current invitation for interview details.",
      task: "Prepare different questions for an early insight workshop and a training contract interview about the same recent finance transaction.",
      sources: ["https://www.paulhastings.com/ko/careers/united-kingdom"],
    },
    {
      name: "Paul Weiss",
      routes: ["vacation"],
      career: "private-equity-law",
      process:
        "The vacation scheme describes interviews and assessments for shortlisted applicants, then exposure to live matters. Read the current office guidance before choosing a scheme.",
      task: "Trace the flow of funds in a buyout. Ask who approves an increase in equity if the lender cuts its commitment.",
      sources: [
        "https://www.paulweiss.com/careers/london-trainee-program/vacation-scheme",
      ],
    },
    {
      name: "Penningtons Manches Cooper",
      routes: ["vacation"],
      sources: [
        "https://www.penningtonslaw.com/careers/early-careers/vacation-schemes/",
      ],
      process:
        "The firm places participants in a practice group for a week. It may invite successful candidates to a final training contract interview afterwards.",
      task: "Turn a page of research into three points for a supervisor and one question about the client’s aim.",
      career: "law",
    },
    {
      name: "Pinsent Masons",
      routes: ["vacation"],
      sources: [
        "https://www.pinsentmasons.com/careers/early-talent/england/vacation-placement",
        "https://app.the-trackr.com/programme/ob0zyfoiis/summer-scheme-2027",
      ],
      process:
        "The England placement route includes a blended online assessment. The assessment day covers an individual interview, a business simulation and a case study.",
      task: "A building project has slipped a month. Sketch the effects on the owner, contractor and lender before proposing a meeting agenda.",
      career: "corporate-law",
    },
    {
      name: "Ropes & Gray",
      routes: ["vacation", "contract"],
      career: "private-equity-law",
      process:
        "The firm describes a blind assessment day. Successful candidates move on to a spring or summer vacation scheme before training contract selection. Give context even if it is already on your form.",
      task: "Explain your role in a project to an assessor who has never seen your CV. State the decision you owned and the evidence you used.",
      sources: ["https://www.ropesgrayrecruiting.com/en/uk/students-graduates"],
    },
    {
      name: "RPC",
      routes: ["vacation"],
      sources: [
        "https://www.rpclegal.com/careers/early-talent/uk/uk-summer-schemes/",
        "https://app.the-trackr.com/company/rpc",
      ],
      process:
        "The London summer scheme uses an application form, an assessment of behaviour, thinking and motivation, then an in-person day. RPC describes the scheme as its main London trainee route.",
      task: "Make a short timeline of a disputed delivery and flag which document could resolve the biggest disagreement.",
      career: "disputes",
    },
    {
      name: "Sidley Austin",
      routes: ["vacation"],
      career: "banking-law",
      process:
        "The London brochure for the 2026 schemes includes an interview timetable and describes recruitment through vacation schemes. Use the latest intake page for the dates.",
      task: "Prepare a short example of a time you challenged an assumption in a complex document and describe the result.",
      sources: [
        "https://www.sidley.com/en/-/media/uploads/2025-london-trainee-recruitment-brochure.pdf?la=en#page=18",
      ],
    },
    {
      name: "Skadden",
      routes: ["vacation"],
      career: "corporate-law",
      process:
        "The London page distinguishes the application year for law and non-law students. It describes rolling review with decisions after the deadline. Check the scheme you can attend.",
      task: "A buyer discovers a major customer could terminate on a sale. Identify what to verify and how that might change the price.",
      sources: [
        "https://www.skadden.com/careers/attorneys/law-students-and-graduates/united-kingdom",
      ],
    },
    {
      name: "Slaughter and May",
      routes: ["insight", "vacation", "contract"],
      sources: [
        "https://www.slaughterandmay.com/careers/early-careers/work-experience-opportunities/work-experience-faqs/",
        "https://www.slaughterandmay.com/careers/early-careers/apply/the-interview/",
      ],
      process:
        "Look at spring open days, Spring Forward and summer work experience. Eligibility depends on your degree and year. The London training contract interview guide covers a written task, discussion of an article and an HR interview. It also describes time to ask a trainee questions.",
      task: "Read a short editorial and present the strongest objection to its main claim before offering your own view.",
      career: "corporate-law",
    },
    {
      name: "Stephenson Harwood",
      routes: ["vacation", "contract"],
      sources: ["https://shlegal.com/careers/early-careers/faqs/"],
      process:
        "The firm asks candidates to choose one of the vacation scheme and training contract routes. Check whether your course and any further study fit the planned start date.",
      task: "Draft a timeline backwards from the start date. Explain why your chosen route suits your current experience.",
      career: "law",
    },
    {
      name: "Sullivan & Cromwell",
      routes: ["vacation", "contract"],
      career: "corporate-law",
      process:
        "The London office lists spring and summer schemes with online applications. Check the separate training contract timetable and required materials before applying.",
      task: "Outline the order of signing, satisfying conditions and completing a fictional cross-border acquisition.",
      sources: [
        "https://www.sullcrom.com/Careers/Offices/United-Kingdom/U.K.-Summer-Vacation-Scheme",
      ],
    },
    {
      name: "Travers Smith",
      routes: ["vacation", "contract"],
      sources: ["https://www.traverssmith.com/join-us/early-careers/faq"],
      process:
        "The FAQ distinguishes direct training contract applications from summer vacation schemes. Check the recruitment period for the route you intend to follow.",
      task: "Compare one transaction and one dispute. Which work would you want to observe first, and why?",
      career: "law",
    },
    {
      name: "Trowers & Hamlins",
      routes: ["vacation", "contract"],
      career: "law",
      process:
        "The firm describes using feedback from the teams hosting summer vacation scheme students when considering them for a training contract.",
      task: "At the midpoint of a short placement, your supervisor asks for more concise updates. Rewrite yesterday’s update in three sentences and plan a follow-up.",
      sources: ["https://www.trowers.com/careers/trainee-solicitors"],
    },
    {
      name: "Vinson & Elkins",
      routes: ["vacation", "contract"],
      career: "banking-law",
      process:
        "London links training offers to completing a placement. Use the practice webinars to identify an area of work and confirm the latest vacation scheme route.",
      task: "A wind project has a signed construction agreement but no confirmed grid date. Explain the issue to a funder.",
      sources: ["https://www.velaw.com/careers/london-graduate-recruitment/"],
    },
    {
      name: "Weil",
      routes: ["insight", "vacation"],
      career: "restructuring-law",
      process:
        "For insight days, explain what you hope to learn and expect a case exercise. For a vacation scheme, show how earlier experience translates to trainee work and check the degree-year rules.",
      task: "A retailer has cash for six weeks. Ask for two figures that would help you compare a sale with a new loan.",
      sources: ["https://ukrecruiting.weil.com/application-process"],
    },
    {
      name: "White & Case",
      routes: ["vacation", "contract"],
      career: "corporate-law",
      process:
        "The firm lists both vacation scheme and direct training applications. Its London office says most trainee places go to people from its vacation schemes.",
      task: "A buyer wants a quick deal across two offices working in different time zones. Draft a short handover with an owner, a deadline and an unresolved question.",
      sources: [
        "https://www.whitecase.com/careers/locations/uk/early-careers/our-offer/vacation-schemes?s=vacation+schemes",
      ],
    },
    {
      name: "Willkie Farr & Gallagher",
      routes: ["vacation"],
      career: "private-equity-law",
      process:
        "The UK page lists spring and summer applications and separate early exposure opportunities. Check the application window and entry year for the particular route.",
      task: "A founder wants to keep running the business after a sale. Compare the founder’s priorities with the incoming investor’s.",
      sources: [
        "https://www.willkie.com/careers/legal-professional/early-careers/discover-more-and-apply/united-kingdom",
      ],
    },
    {
      name: "Wilsons",
      routes: ["contract"],
      sources: [
        "https://www.wilsonsllp.com/careers/trainees?_device=desktop",
        "https://app.the-trackr.com/programme/cs0jcox3l5/training-contract",
      ],
      process:
        "The firm lists a trainee assessment day and emphasises early client responsibility, clear communication and handling competing tasks.",
      task: "Draft a polite update for a client who needs a reply before your supervisor is available. Be precise about what you can confirm.",
      career: "law",
    },
  ],
  engineering: [
    {
      name: "AECOM",
      routes: ["graduate"],
      career: "civil",
      process:
        "UK and Ireland graduate guidance describes an online exercise covering reasoning and behaviour, followed by an interview that can be online or in the office.",
      task: "Compare two sites for a bus stop. Explain how you would collect evidence on accessibility and passenger demand, then name a reason to revise your choice.",
      sources: [
        "https://aecom.com/careers/graduates-and-early-careers/uk-ireland/",
      ],
    },
    {
      name: "Airbus",
      routes: ["insight", "internship", "graduate"],
      sources: [
        "https://www.airbus.com/en/careers/FAQs",
        "https://www.airbus.com/en/careers",
        "https://www.airbus.com/en/newsroom/press-releases/2026-10-airbus-programme-helps-students-discover-engineering-careers",
      ],
      process:
        "The general application guide flags possible technical tests, cases or online tasks depending on the role. Its North Wales school programme is a local insight example. Check the UK location filter for student roles.",
      task: "Show how you would test an improvement to a passenger experience without relying on one enthusiastic user.",
      career: "aerospace",
    },
    {
      name: "Amazon",
      routes: ["placement"],
      sources: [
        "https://www.amazon.jobs/en/jobs/10589681/operations-engineering-intern-early-careers-2027",
        "https://app.the-trackr.com/programme/iuc9f38emx/operations-engineering-intern-12-months-start-date-q2-2027",
      ],
      process:
        "The operations engineering intern advert specifies a full-time year and lists possible teams including planning and reliability maintenance. Confirm which site hosts your intake.",
      task: "Compare two warehouse layouts by estimating how far an item travels.",
      career: "systems",
    },
    {
      name: "Arm",
      routes: ["internship", "graduate"],
      sources: ["https://careers.arm.com/Emerging-talent-FAQ"],
      process:
        "The emerging talent FAQ describes follow-up interviews with technical discussion and problem solving. Arm asks candidates to explain the discipline they want to pursue.",
      task: "Compare two ways to reduce latency. Explain what you would measure before trading speed for power consumption.",
      career: "electrical",
    },
    {
      name: "Arup",
      routes: ["internship", "placement", "graduate"],
      sources: [
        "https://www.arup.com/en-us/careers/early-careers/graduates/uk-india-middle-east-and-africa/",
        "https://www.arup.com/en-us/careers/early-careers/internships/uk/",
      ],
      process:
        "UK internships include behavioural, logic and critical thinking assessments. The graduate guide describes a virtual written or technical exercise, a case presentation and a competency interview.",
      task: "Prepare a site sketch with two constraints, a missing measurement and a recommendation you would revisit after a survey.",
      career: "civil",
    },
    {
      name: "AstraZeneca",
      career: "chemical",
      routes: ["graduate"],
      sources: ["https://careers.astrazeneca.com/engineering-graduate"],
      process:
        "The engineering graduate programme may include an online assessment. Shortlisted candidates attend an interview day. Prepare a project where moving from a bench test to a larger run changed a decision.",
      task: "A pilot batch takes twice as long to cool as predicted. Sketch the temperature readings you would want before recommending a change.",
    },
    {
      name: "AtkinsRéalis",
      routes: ["internship", "placement", "graduate"],
      sources: [
        "https://careers.atkinsrealis.com/en/early-careers/uk/graduates/selection-process",
        "https://careers.atkinsrealis.com/en/early-careers/uk/placements/faqs-placements",
        "https://app.the-trackr.com/programme/vsw4nreb9c/engineering-graduate-programme",
        "https://careers.atkinsrealis.com/en/early-careers/uk/careers-hub/graduates/all-graduate-jobs/nuclear-safety-graduate-scheme-nuclear",
      ],
      process:
        "The graduate route includes an online simulation with cognitive tasks and a virtual interview. Only one graduate application is allowed per cycle. Summer and industrial placements have separate guidance.",
      task: "Choose one local transport project and present the trade-off between journey time, cost and disruption.",
      career: "civil",
    },
    {
      name: "AWE",
      routes: ["graduate"],
      career: "systems",
      process:
        "Choose one graduate pathway. The guidance provides for practice assessments and a briefing webinar for those progressing to an assessment centre. Check eligibility before applying.",
      task: "Take a fictional requirements register and explain how you would handle two owners disagreeing about whether a test is complete.",
      sources: [
        "https://www.awe.co.uk/careers/early-careers/evolve-graduate-programme/application-process/",
      ],
    },
    {
      name: "Babcock",
      routes: ["graduate"],
      sources: [
        "https://careers.babcockinternational.com/emerging-talent/graduates/application-process/",
      ],
      process:
        "The graduate guide includes a one-way video about motivation and a virtual centre with a presentation, group activity and interview.",
      task: "Give a two-minute update on a project delay. Let the group challenge the recovery plan before agreeing next steps.",
      career: "systems",
    },
    {
      name: "BAE Systems",
      routes: ["internship", "placement", "graduate"],
      sources: [
        "https://careers.baesystems.com/locations/uk/graduates/engineering",
        "https://careers.baesystems.com/locations/uk/internships/summer-internships",
        "https://app.the-trackr.com/programme/dnqsnnxac8/undergraduate-engineer-2027",
      ],
      process:
        "Graduate engineering includes online tasks and recorded answers. The summer internship route describes games, video questions and an interview. Check individual eligibility and vetting requirements.",
      task: "Link a degree module to a team project. Show where you recorded a requirement and how your team verified it.",
      career: "systems",
    },
    {
      name: "Balfour Beatty",
      routes: ["internship", "placement"],
      sources: [
        "https://www.balfourbeatty.com/careers/early-careers/industry-placements/",
      ],
      process:
        "The firm distinguishes summer placements from an industrial year between university years. It describes both site and office opportunities.",
      task: "Sketch how a late material delivery changes the critical path. Which tasks could continue while you wait?",
      career: "civil",
    },
    {
      name: "BAM",
      routes: ["graduate"],
      sources: [
        "https://www.bamcareers.com/global/en/job/28150",
        "https://app.the-trackr.com/programme/spncj4qrv1/bam-graduate-programme-2027",
      ],
      process:
        "The Newcastle mechanical and electrical graduate example lists an initial interview followed by an in-person assessment for shortlisted candidates. Check your own team’s location and format.",
      task: "How would you explain a change in site access to two groups with different needs?",
      career: "civil",
    },
    {
      name: "BMT",
      routes: ["graduate"],
      career: "naval",
      process:
        "A marine engineering graduate example on Gradcracker describes professional development and support towards chartership. Check the current advert for entry criteria and selection stages.",
      task: "A survey vessel has a fixed energy allowance. Show how you would compare a longer measurement window with a longer return journey.",
      sources: [
        "https://www.gradcracker.com/hub/207/bmt/graduate-job/85831/graduate-marine-engineer-october-2027-start",
      ],
    },
    {
      name: "BMW Group",
      career: "automotive",
      routes: ["placement"],
      sources: ["https://www.bmwgroup.jobs/gb/en/future-talent/students.html"],
      process:
        "For UK student roles, screening leads to an online psychometric test. A recruiter may call or arrange a video interview before a manager interview or an assessment centre.",
      task: "A vibration appears on one production line after a wheel supplier changes. Describe a comparison that separates the supplier effect from the line effect.",
    },
    {
      name: "Bosch",
      routes: ["placement"],
      career: "automotive",
      process:
        "Trackr’s industrial placement listing covers several disciplines. Check the specific Bosch vacancy for the location, responsibilities, submission requirements and interview format.",
      task: "Draft a test log that would let someone distinguish a software change from a change in road conditions.",
      sources: [
        "https://www.bosch.co.uk/careers/start-your-career/",
        "https://app.the-trackr.com/programme/s8bevqv4a7/engineering-placement-programme-2027",
      ],
    },
    {
      name: "bp",
      routes: ["internship"],
      sources: ["https://careers.bp.com/early-careers/internships"],
      process:
        "The matching tool identifies eligible vacancies. The internship guide lists a technical interview and assessment centre. Select a UK role to check its precise requirements.",
      task: "Draw a simple process with flows in and out. Explain what could cause a mismatch between those readings.",
      career: "chemical",
    },
    {
      name: "Cambridge Consultants",
      routes: ["internship", "placement", "graduate"],
      sources: [
        "https://www.cambridgeconsultants.com/careers/early-careers/",
        "https://app.the-trackr.com/programme/ltmrnkpieu/graduate-engineer-2027",
      ],
      process:
        "The firm describes year-long paid placements as well as shorter opportunities, including six-month and summer options. Check the duration attached to each role.",
      task: "Pitch a test plan for an unfamiliar product to someone without a technical background.",
      career: "systems",
    },
    {
      name: "Capgemini",
      routes: ["graduate"],
      sources: [
        "https://www.capgemini.com/gb-en/careers/career-paths/graduates-and-apprenticeships/graduates/graduates-faqs/",
        "https://app.the-trackr.com/programme/lryun68sjf/engineering-graduate-2027",
      ],
      process:
        "The UK graduate guide covers a CV application and a digital interview. Successful interviewees enter a pool for assessment centre consideration. Check the specific engineering stream.",
      task: "Trace a user need through design, testing and handover. Identify which requirement would be hardest to measure.",
      career: "systems",
    },
    {
      name: "Centrica",
      routes: ["placement"],
      sources: [
        "https://app.the-trackr.com/programme/qv572tjnyn/placement-engineer-2027",
      ],
      process:
        "Look for the placement engineer listing and check the advertised start month against your university calendar.",
      task: "Explain how you would estimate annual energy savings from a week of readings.",
      career: "electrical",
    },
    {
      name: "Dyson",
      routes: ["internship", "placement", "graduate"],
      sources: [
        "https://careers.dyson.com/en-gb/what-you-can-do/early-careers/united-kingdom/",
      ],
      process:
        "The UK careers page covers product development internships, placements and graduate positions. A placement can lead to consideration for a later full-time role.",
      task: "Pick an everyday appliance. Define a measurable design improvement and a repeatable way to compare prototypes.",
      career: "mechanical",
    },
    {
      name: "EDF",
      routes: ["graduate"],
      sources: ["https://careers.edfenergy.com/graduate-careers"],
      process:
        "The graduate page describes a game-based behavioural assessment, a strengths video and an assessment centre with group and individual tasks.",
      task: "Explain how you reacted when data challenged your preferred design. Make clear what changed after you checked it.",
      career: "electrical",
    },
    {
      name: "Frazer-Nash Consultancy",
      routes: ["graduate"],
      career: "systems",
      process:
        "The graduate FAQ describes review as applications arrive, an online task, a video interview and a final interview including a presentation.",
      task: "A sensor and display disagree about when a measurement was taken. Explain how you would trace one reading through the system and present what you found.",
      sources: ["https://careers.fnc.co.uk/uk/en/early-careers-faq-s"],
    },
    {
      name: "Graphcore",
      routes: ["internship", "placement", "graduate"],
      sources: [
        "https://www.graphcore.ai/hubfs/assets/images/content/graduates_page/GRAPHCORE%20GUIDE%20-%20EARLY%20CAREERS.pdf#page=1",
        "https://app.the-trackr.com/programme/6rd7weqkb9/silicon-summer-intern-2027",
        "https://app.the-trackr.com/programme/abriadrzsd/2027-engineering-intern-scheme",
        "https://app.the-trackr.com/programme/group/lvvheh808i/graduate-engineer-2027",
      ],
      process:
        "The early careers guide describes technical discussion in interview and asks candidates to understand the business and its customers. Trackr separates silicon summer internships, longer placements and graduate engineering.",
      task: "Draw the data path through a simple device and predict where extra bandwidth would have the greatest effect.",
      career: "electrical",
    },
    {
      name: "GSK",
      career: "manufacturing",
      routes: ["graduate", "placement", "internship"],
      sources: [
        "https://www.gsk.com/en-gb/careers/early-careers/application-process",
      ],
      process:
        "GSK describes an interactive assessment with a timed section. Some roles add a video interview. A live assessment centre is the final stage, either online or at a site. Check the invitation for your route.",
      task: "A packaging line rejects more cartons after a camera adjustment. Explain how you would measure false rejects and check for missed defects.",
    },
    {
      name: "Jacobs",
      routes: ["graduate"],
      career: "environmental",
      process:
        "The company FAQ encourages applications matched to your skills and describes a submission confirmation. Check the advertised team and job for local assessment stages.",
      task: "A water network report averages demand across weekdays and weekends. Explain which pattern it might hide and how you would present both.",
      sources: ["https://www.jacobs.com/faqs"],
    },
    {
      name: "JCB",
      routes: ["graduate", "placement"],
      career: "manufacturing",
      process:
        "The graduate application asks for a CV and motivation. It describes eligibility screening, online assessment and an interview and group exercise. Check the placement page separately.",
      task: "Explain how to investigate a drop in completed assemblies when each machine reports normal speed.",
      sources: [
        "https://earlycareers.jcb.com/engineering-gs",
        "https://earlycareers.jcb.com/undergrads-es-placement",
      ],
    },
    {
      name: "JLR",
      routes: ["placement"],
      sources: [
        "https://careers.jlr.com/early-careers/uk-opportunities/uk-undergraduates",
        "https://careers.jlr.com/early-careers/early-careers/supporting-your-application",
      ],
      process:
        "The undergraduate engineering route offers experience in industry. The wider selection guide describes online tests and an assessment centre combining a behavioural interview with a technical exercise. Check your invite for the exact format.",
      task: "Draw a target performance curve. Explain why the team might accept a slower prototype if its results vary less.",
      career: "mechanical",
    },
    {
      name: "Johnson Matthey",
      career: "chemical",
      routes: ["graduate"],
      sources: [
        "https://matthey.com/careers/early-careers/uk-process-engineering-development-programme-pedp-",
      ],
      process:
        "The UK Process Engineering Development Programme invites online applications from chemical engineering graduates and PhDs. The programme page describes technical work but leaves the selection stages open.",
      task: "Two plants report the same output with different energy use. Normalise the data and give the client one reason the apparent saving may disappear.",
    },
    {
      name: "Laing O'Rourke",
      career: "civil",
      routes: ["graduate"],
      sources: [
        "https://careers.laingorourke.com/jobs/2027-plant-and-lifting-engineering-assistant-engineer-united-kingdom-dartford-cambridgeshire",
      ],
      process:
        "The 2027 plant and lifting graduate advert starts with a CV. Online exercises cover judgement, work preferences and numerical and critical reasoning. Two recorded answers precede an in-person centre with individual work, interviews and a group activity.",
      task: "Two subcontractors need the same crane slot. Outline a revised sequence, identify the dependency that could delay both teams and brief the site manager in a minute.",
    },
    {
      name: "Leonardo",
      routes: ["graduate", "placement"],
      career: "electronics",
      process:
        "The UK early careers FAQ asks applicants to relate their own experience and skills to the role and motivation for joining. Check which selection steps apply to your specific business area.",
      task: "Choose one piece of hardware from a project. Describe the test that best supported your choice and a result that would make you revisit it.",
      sources: [
        "https://careers.uk.leonardo.com/gb/en/early-careers-frequently-asked-questions",
      ],
    },
    {
      name: "MBDA",
      routes: ["placement"],
      sources: [
        "https://www.mbdacareers.co.uk/early-careers/undergraduate-placements",
      ],
      process:
        "The placement route includes recorded responses to simulated work tasks. Managers review the application and assessment results when selecting candidates for an assessment centre.",
      task: "Practise explaining a change request in a student project. What should the team retest, and who needs to agree the change?",
      career: "systems",
    },
    {
      name: "Mercedes AMG High Performance Powertrains",
      routes: ["placement", "graduate"],
      sources: [
        "https://www.mercedes-amg-hpp.com/early-careers/",
        "https://app.the-trackr.com/programme/group/s55wy6mul5/graduate-engineer-2027",
      ],
      process:
        "The early careers page covers undergraduate placements and graduate opportunities. It describes CV review by recruitment and hiring managers, with support for assessment adjustments.",
      task: "Choose a design trade-off you can quantify. Be ready to justify it to a manager who did not see your original calculations.",
      career: "mechanical",
    },
    {
      name: "Moog",
      routes: ["placement", "graduate"],
      sources: [
        "https://www.moog.com/careers/students-and-early-careers.html",
        "https://app.the-trackr.com/programme/9te3wnlvn2/engineering-intern-2027",
        "https://app.the-trackr.com/programme/i6w1kzsqq2/engineering-graduate-2027",
      ],
      process:
        "The firm describes hands-on internships with coaching. Trackr lists UK engineering internship and graduate opportunities separately. Check the location and degree criteria for each.",
      task: "Pick a moving component and explain how you would compare two prototypes under identical conditions.",
      career: "mechanical",
    },
    {
      name: "Mott MacDonald",
      routes: ["placement", "graduate"],
      sources: [
        "https://www.mottmac.com/en-us/careers/early-careers/uk-europe/graduate-scheme/",
        "https://app.the-trackr.com/programme/gcyahvzqwn/early-careers-development-programme-2027",
      ],
      process:
        "The graduate guide describes an online assessment, an application form or CV depending on location, and an interview. The industrial placement is a separate listing.",
      task: "Give an example of a design constraint that came from the community using a project, and how you would measure its impact.",
      career: "civil",
    },
    {
      name: "National Gas",
      career: "energy",
      routes: ["graduate", "placement"],
      sources: ["https://jobs.nationalgas.com/content/Application-Process/"],
      process:
        "National Gas advises applicants to show achievements and technical training on their CV. A cover letter is optional in its general guidance. Prepare interview examples linked to its competencies and check your specific advert for assessment steps.",
      task: "Two meters disagree about energy usage after a maintenance visit. Explain which units, timestamps and calibration records you would check before reporting a loss.",
    },
    {
      name: "National Grid",
      routes: ["internship", "placement"],
      sources: [
        "https://jobs.nationalgrid.com/uk/early-careers/internship-programme",
        "https://jobs.nationalgrid.com/uk/early-careers/how-we-hire",
      ],
      process:
        "The summer and industrial programmes target penultimate-year students. The early careers guide describes an online assessment including a game, then an assessment centre with other applicants.",
      task: "Sketch a day of electricity demand and identify the two assumptions that most affect your estimated peak.",
      career: "electrical",
    },
    {
      name: "NCR Atleos",
      routes: ["graduate"],
      career: "mechanical",
      process:
        "Trackr has listed a graduate mechanical design route. Treat that as an example from an earlier intake and verify the current design vacancy and selection process before applying.",
      task: "A prototype enclosure takes too long to service. Explain how you would measure the effect of changing the fastener layout.",
      sources: ["https://app.the-trackr.com/company/ncr-atleos"],
    },
    {
      name: "Network Rail",
      routes: ["graduate"],
      sources: [
        "https://www.earlycareers.networkrail.co.uk/recruitment-journey-and-application-process/",
      ],
      process:
        "The graduate path includes a form, online tasks, possible extra activities for the chosen scheme and an assessment day tailored to the role.",
      task: "Rehearse comparing two maintenance windows. Include affected passenger numbers, time for checks and a contingency.",
      career: "civil",
    },
    {
      name: "NG Bailey",
      routes: ["graduate"],
      sources: [
        "https://www.ngbailey.com/uploads/docs/Graduate_Hints_and_Tips.pdf#page=1",
        "https://app.the-trackr.com/programme/91qw77tb3d/engineering-graduate-2027",
      ],
      process:
        "The graduate guide explains the competency-based interview approach. Check the requirements for working in different locations and when degree results are needed.",
      task: "Explain how a change to equipment size affects the other teams designing a building.",
      career: "electrical",
    },
    {
      name: "Nuclear Graduates",
      routes: ["graduate"],
      career: "nuclear",
      process:
        "Apply once under the discipline that fits your degree. Candidates progressing to the assessment centre learn which sponsoring organisations are recruiting for that discipline.",
      task: "Pick two sponsors. For each, relate a project you have completed to an advertised responsibility and identify a question to ask the team.",
      sources: [
        "https://nucleargraduates.com/apply-now",
        "https://nucleargraduates.com/selection",
      ],
    },
    {
      name: "Oxford Instruments",
      routes: ["placement"],
      sources: [
        "https://jobs.oxinst.com/job/Belfast-Embedded-Systems-FPGA-Engineering-Placement-Student/1380688557/",
        "https://app.the-trackr.com/programme/nqrhaazvl6/2027-intern-engineer",
      ],
      process:
        "A Belfast example is a 12-month placement working on programmable electronics, from design to manufacturing. Check placement dates and the product group for your own vacancy.",
      task: "Describe a lab measurement that varied across repeats and how you investigated the cause.",
      career: "electrical",
    },
    {
      name: "Parker Meggitt",
      routes: ["internship", "placement"],
      career: "aerospace",
      process:
        "Trackr lists an engineering internship and a rotational industrial placement. Match the expected duration to your course and verify the assessment steps with the recruiting team.",
      task: "Explain how you would hand a test investigation over between rotations and make it possible for someone else to reproduce the result.",
      sources: [
        "https://app.the-trackr.com/programme/lhdn1zrohf/engineering-internship-2027",
        "https://app.the-trackr.com/programme/kdsqegc0qk/engineering-rotational-intern-programme-2027",
      ],
    },
    {
      name: "QinetiQ",
      routes: ["graduate"],
      career: "systems",
      process:
        "One UK graduate advert asks for mandatory answers, a CV and a one-page letter, then describes a Cappfinity skills assessment and an interview. Confirm the steps for the engineering discipline you choose.",
      task: "Brief a project lead on the difference between meeting a written requirement and meeting the end user’s actual need.",
      sources: [
        "https://careers.qinetiq.com/job/Malvern-Human-Peformance-Graduate-UKD-2027-Engl/1466769233/",
        "https://app.the-trackr.com/programme/11mcrnhwnm/qinetiq-graduate-programme-2027",
      ],
    },
    {
      name: "Rider Levett Bucknall",
      routes: ["graduate"],
      sources: [
        "https://www.rlb.com/europe/careers/early-careers/",
        "https://app.the-trackr.com/programme/group/hx3gpxov0t/engineering-2027-graduate-schemes",
      ],
      process:
        "The graduate programme runs over two years. Shortlisted applicants start with an informal recruitment call. The careers page also describes work experience, placements and internships.",
      task: "Estimate the effect of material price changes on a fixed project budget.",
      career: "civil",
    },
    {
      name: "Ridge",
      routes: ["graduate"],
      sources: [
        "https://ridge.co.uk/careers/future-talent/",
        "https://app.the-trackr.com/programme/group/etwufzdg75/evolve-graduate-programme-2027",
      ],
      process:
        "Evolve is a two-year graduate programme. The guide sets out an online application, assessments and interviews. Check the discipline offered at your preferred office.",
      task: "Explain how an architect’s design change might affect a drainage layout.",
      career: "civil",
    },
    {
      name: "Rolls-Royce",
      routes: ["insight", "internship", "graduate"],
      sources: [
        "https://careers.rolls-royce.com/~/media/files/r/rolls-royce-careers-v3/rolls-royce%20uk%20apprenticeship%20assessment%20centre%20preparation%20guide%202026.pdf#page=19",
        "https://careers.rolls-royce.com/en/students-and-graduates/united-kingdom/work-experience",
        "https://app.the-trackr.com/programme/group/o0xv000rr9/engineering-and-technology-summer-internship-uk",
      ],
      process:
        "The 2026 UK guide specifies a seven-minute technical presentation for Engineering and Technology graduates, year placements and summer interns. Explain the idea to a non-specialist, relate it to the business and reflect on what you learnt. Check your own invitation for the brief.",
      task: "Present a design project with one failed iteration. Explain why the evidence justified changing your initial idea.",
      career: "aerospace",
    },
    {
      name: "RWE",
      career: "energy",
      routes: ["graduate"],
      sources: [
        "https://www.rwe.com/en/rwe-careers-portal/early-careers/graduate-programmes/",
      ],
      process:
        "RWE lists an online test, a recorded interview and an assessment centre as the usual stages after a graduate application. Check the programme description for any differences.",
      task: "A wind farm produced less power this quarter despite higher average wind speed. Give two explanations and name the data that would distinguish them.",
    },
    {
      name: "ScottishPower",
      career: "electrical",
      routes: ["graduate"],
      sources: [
        "https://www.scottishpower.com/people_careers/careers/graduate_programmes",
      ],
      process:
        "The graduate route starts with an online application and assessment. Candidates who progress attend an assessment centre with an interview and an exercise. Prepare to defend an engineering choice to a mixed audience.",
      task: "A town expects more evening demand from vehicle charging. Compare shifting demand with upgrading capacity. Which hour of data would matter most?",
    },
    {
      name: "Seagate Technology",
      routes: ["placement"],
      sources: [
        "https://app.the-trackr.com/programme/rwmwyynhgo/manufacturing-engineering-intern",
        "https://app.the-trackr.com/programme/2cp3hx6aew/industrial-engineering-intern-wafer-operations-and-technology-planning",
      ],
      process:
        "The manufacturing and industrial engineering placements are separate examples. Compare the day-to-day remit before tailoring a CV.",
      task: "A production line has a higher output but more rework. Calculate the number of good units per shift.",
      career: "mechanical",
    },
    {
      name: "Sellafield Ltd",
      routes: ["graduate"],
      career: "nuclear",
      process:
        "The graduate process describes a strengths video interview followed by an in-person assessment centre with paired and individual exercises, interviews and a technical presentation.",
      task: "Present a project with one unresolved evidence gap. Explain who should review it and what decision depends on the result.",
      sources: [
        "https://careers.sellafieldsite.co.uk/early-careers/graduates/",
      ],
    },
    {
      name: "Severn Trent",
      career: "environmental",
      routes: ["graduate"],
      sources: [
        "https://www.careers.severntrent.com/job/Coventry-Graduate-Engineering-Design-Process-Engl/1378136657/",
      ],
      process:
        "The 2027 process design graduate advert specifies face-to-face assessment. Check the invitation for the format and any earlier tests. Practise explaining a process choice with a diagram a non-engineer could follow.",
      task: "A treatment site records a lower discharge concentration after heavy rain. Use flow and concentration to explain why the total mass discharged could still rise.",
    },
    {
      name: "Shell",
      routes: ["internship"],
      sources: [
        "https://www.shell.co.uk/about-us/careers/shell-assessed-internship-programme.html",
      ],
      process:
        "The UK assessed internship includes simulated work and a recorded interview. The technical route specifies study towards a master’s degree or equivalent.",
      task: "Show how you compared two process options. State a measurable outcome and how you checked the quality of the input data.",
      career: "chemical",
    },
    {
      name: "Siemens",
      routes: ["internship", "placement"],
      career: "electrical",
      process:
        "UK internship recruitment includes screening and an online behavioural assessment. Candidates may record a video interview before an assessment centre interview.",
      task: "A display shows an intermittent fault in a simulation. Explain how you would compare a known input with the recorded output and share your findings with the team.",
      sources: [
        "https://www.siemens.com/en-gb/company/jobs/growth-careers/internships/",
      ],
    },
    {
      name: "SSE",
      routes: ["graduate"],
      sources: [
        "https://careers.sse.com/apply-for-a-role-with-sse",
        "https://app.the-trackr.com/programme/0gkz5ymu5d/graduate-programme-2027",
      ],
      process:
        "The general hiring guide describes review of the CV, education and technical skills. Check the graduate advert to see which assessment activities apply.",
      task: "Compare two project proposals with the same annual energy output but different peak generation times.",
      career: "electrical",
    },
    {
      name: "Stantec",
      routes: ["graduate"],
      career: "civil",
      process:
        "The UK graduate guide describes a video interview and an opportunity to meet the team. Prepare to explain your interest in that office and ask about work on a current project.",
      task: "A town is comparing two ways to improve drainage. Identify which information is missing from a cost-only comparison and explain how you would obtain it.",
      sources: [
        "https://www.stantec.com/content/dam/stantec/files/PDFAssets/UK/uk-graduate-brochure-0925.pdf#page=14",
      ],
    },
    {
      name: "Thales",
      routes: ["graduate"],
      sources: [
        "https://careers.thalesgroup.com/global/en/job/TGPTGWGLOBALR0337839EXTERNALENGLOBAL",
        "https://app.the-trackr.com/programme/dosmbtuhxy/2027-engineering-graduate",
      ],
      process:
        "A Glasgow systems graduate advert describes a video interview and virtual assessment centre. Activities can include a presentation, group work and a competency interview. Other roles can differ.",
      task: "Talk through how you would test two components together after each had passed separate checks.",
      career: "systems",
    },
    {
      name: "Thames Water",
      routes: ["insight", "internship", "graduate"],
      sources: ["https://careers.thameswater.co.uk/our-roles/emerging-talent/"],
      process:
        "Emerging Talent covers work experience, internships and graduate schemes. The site describes virtual or in-person assessment centres. Confirm which steps apply to your intake.",
      task: "A region uses more water despite stable household numbers. Name three explanations and the first dataset you would check.",
      career: "civil",
    },
    {
      name: "UK Atomic Energy Authority",
      routes: ["placement", "graduate"],
      sources: [
        "https://careers.ukaea.uk/early-careers/graduate-scheme/",
        "https://app.the-trackr.com/programme/group/poy8gqmgoy/placement-development-programme-2027",
      ],
      process:
        "The graduate scheme describes an initial online conversation with a technical manager, then an on-site panel, presentation and assessments. Check the separate placement listing for student routes.",
      task: "Summarise a research project in three slides covering the question, a surprising result and the next experiment.",
      career: "mechanical",
    },
    {
      name: "UK National Nuclear Laboratory",
      routes: ["internship", "placement"],
      career: "nuclear",
      process:
        "Trackr lists a summer internship and a placement separately. Compare duration and degree requirements on the laboratory advert before applying. Selection stages need confirmation.",
      task: "A project report references two different issues of the same drawing. Explain how to log the discrepancy and identify who should review it.",
      sources: [
        "https://app.the-trackr.com/programme/tmrfh2qay1/placement-engineer-2027",
        "https://app.the-trackr.com/programme/lqv5nhhxw9/engineering-internship-2027",
      ],
    },
    {
      name: "Unilever",
      career: "manufacturing",
      routes: ["graduate"],
      sources: [
        "https://careers.unilever.com/en/uk-and-ireland-early-career-UFLP-Research-and-Development",
      ],
      process:
        "The UK and Ireland R&D graduate route includes profile assessments after the form. Its digital interview includes three short responses and a business case, followed for successful candidates by a day of simulated work.",
      task: "A new refill pack uses 20% less material but fails more drop tests. Set out the evidence needed to compare waste per successful delivery.",
    },
    {
      name: "Vodafone",
      career: "systems",
      routes: ["graduate"],
      sources: [
        "https://careers.vodafone.com/early-careers/application-process/",
      ],
      process:
        "Vodafone’s early careers guidance includes a pattern reasoning task and recorded interview. The assessment centre combines a team problem and presentation, a stakeholder role play and an individual interview. Check your local invitation.",
      task: "A rollout improves average connection speed while complaints increase. In a mock stakeholder meeting, explain which users could be worse off and how you would find them.",
    },
    {
      name: "WSP",
      routes: ["graduate"],
      sources: ["https://www.wsp.com/en-gb/careers/graduates/"],
      process:
        "Applicants who pass screening face cognitive, personality and situational judgement tasks. A further review leads to an interview day or an interview with two team members.",
      task: "Talk through two alternative routes for a cycle path. Explain what would make you revisit the choice after consultation.",
      career: "civil",
    },
  ],
};
export function sourceLabel(url: string) {
  const { hostname } = new URL(url);
  if (hostname === "app.the-trackr.com") return "Trackr";
  if (hostname === "www.gradcracker.com") return "Gradcracker";
  return "Employer";
}
const magicCircle = new Set([
  "A&O Shearman",
  "Clifford Chance",
  "Freshfields",
  "Linklaters",
  "Slaughter and May",
]);
const usFirms = new Set([
  "Arnold & Porter",
  "Dechert LLP",
  "Reed Smith",
  "Orrick, Herrington & Sutcliffe",
  "Simpson Thacher & Bartlett",
  "Fried Frank",
  "Mayer Brown",
  "McGuireWoods",
  "Perkins Coie",
  "Morgan Lewis",
  "Greenberg Traurig",
  "Paul, Weiss",
  "Ropes & Gray",
  "Akin",
  "Paul Hastings",
  "Covington & Burling",
  "Latham & Watkins",
  "Skadden",
  "Weil",
  "Gibson Dunn",
  "Sullivan & Cromwell",
  "Davis Polk",
  "Paul Weiss",
  "Milbank",
  "Debevoise & Plimpton",
  "Willkie Farr & Gallagher",
  "Cleary Gottlieb",
  "Sidley Austin",
  "Vinson & Elkins",
  "Jones Day",
  "Cooley",
  "Goodwin",
  "Morrison Foerster",
  "Baker McKenzie",
  "Kirkland & Ellis",
  "White & Case",
]);
export function groupName(name: string) {
  return magicCircle.has(name)
    ? "Magic Circle"
    : usFirms.has(name)
      ? "US firm"
      : "";
}
export function matches(employer: Employer, route: string, query: string) {
  const normalise = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  const family = normalise(query).replace(/^usfirms$/, "usfirm");
  if (family === "usfirm" || family === "magiccircle")
    return (
      (!route || employer.routes.some((r) => r === route)) &&
      normalise(groupName(employer.name)) === family
    );
  const terms = normalise(
    [
      employer.name,
      groupName(employer.name),
      employer.process,
      employer.career,
      ...employer.routes.map((r) => routeNames[r]),
    ].join(" "),
  );
  return (
    (!route || employer.routes.some((r) => r === route)) &&
    query
      .trim()
      .split(/\s+/)
      .every((word) => terms.includes(normalise(word)))
  );
}
