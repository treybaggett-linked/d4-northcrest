// ---------------------------------------------------------------------------
// Northcrest Advisors — site content data
// Single source of truth for services, industries, and team.
// All pages are data-driven from these arrays.
// ---------------------------------------------------------------------------

export interface ContentItem {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  overview: string[];
  highlights: string[];
  imageSrc: string;
}

export interface TeamMember {
  name: string;
  title: string;
  bio: string;
  photo: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  imageSrc: string;
  body: string[];
}

// ---------------------------------------------------------------------------
// Insights (blog)
// ---------------------------------------------------------------------------
export const INSIGHTS: InsightArticle[] = [
  {
    slug: "year-end-tax-moves-business-owners",
    title: "5 Year-End Tax Moves Every Business Owner Should Make Before December 31",
    excerpt:
      "The last quarter is not a time to go quiet on taxes. These five moves — available to most small and mid-size businesses — can meaningfully reduce your bill if you act before the calendar flips.",
    category: "Tax Planning",
    date: "November 12, 2024",
    author: "Katherine Albright",
    readTime: "6 min read",
    imageSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80&auto=format&fit=crop",
    body: [
      "The fourth quarter is when proactive tax planning either happens or gets missed entirely. By January 1, most of your options are gone. Here are five moves worth reviewing with your advisor before year-end.",
      "First, accelerate deductions into the current year if you expect your income — and thus your effective rate — to be lower next year. That means pulling forward equipment purchases, prepaying deductible expenses, and timing any discretionary charitable contributions. The inverse also applies: if you expect a higher-income year next year, consider deferring deductions instead.",
      "Second, review your retirement plan contributions. If you have a SEP-IRA, you have until the filing deadline (plus extensions) to fund it — but for SIMPLE IRAs and 401(k) plans, the employee contribution deadline is December 31. Maximizing these reduces taxable income now while building long-term security.",
      "Third, harvest capital losses in your investment accounts if you are sitting on unrealized losses that offset gains taken earlier in the year. The wash-sale rule prohibits repurchasing the same or substantially identical security within 30 days, but you can buy into a comparable position.",
      "Fourth, accelerate business equipment purchases before December 31 if you want to take bonus depreciation or Section 179 in the current year. Both provisions allow immediate expensing rather than multi-year depreciation — but the asset must generally be placed in service by year-end.",
      "Fifth, review your estimated tax payments. If you have had a strong year and underpaid, the fourth-quarter estimated payment (due January 15) is your last chance to avoid underpayment penalties. Your advisor can run a quick projection to tell you exactly what you owe.",
    ],
  },
  {
    slug: "cash-flow-gap-construction",
    title: "The Cash Flow Gap That Quietly Kills Construction Businesses",
    excerpt:
      "You can be profitable on paper and still run out of money. In construction, the timing mismatch between costs and collections is the number-one financial risk most contractors underestimate.",
    category: "Industry Insights",
    date: "September 5, 2024",
    author: "Thomas Reeves",
    readTime: "8 min read",
    imageSrc:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format&fit=crop",
    body: [
      "Walk into almost any struggling construction business and the first thing you'll notice is that it does not look like a struggling business on paper. The P&L shows profit margins in the 8–12% range. The backlog is strong. Yet the owner is personally funding payroll in the third week of every month. What is happening?",
      "The answer is the cash flow gap — the span of time between when you spend money on a project and when you collect it. In construction, that gap is structural and wide. You mobilize equipment, pay subcontractors, purchase materials, and fund labor weeks or months before a payment application is processed, approved, and paid. Retainage — typically 5–10% of each payment — stays locked up until project completion, often a year or more after the costs were incurred.",
      "Understanding your cash conversion cycle is the first step. Add together your average days to submit a billing application, your owner's average payment timeline, and the retainage percentage — and you have a rough picture of how long each dollar is tied up. For many general contractors, that number exceeds 90 days on the collection side while labor and materials costs hit in 0–30 days.",
      "There are three levers that actually move the needle. First, tighten your billing schedule — front-load your schedule of values where contract terms allow, and submit applications on the earliest possible day each period. Second, negotiate retainage reduction or release schedules with owners, particularly on long-duration projects where early phases are clearly complete. Third, use a working capital line of credit as a structural tool, not an emergency measure — it should be sized to cover your maximum anticipated cash trough, drawn routinely, and paid down as collections arrive.",
      "The businesses that manage this well treat cash flow forecasting as a weekly discipline, not an annual exercise. They project out 13 weeks by job, aggregate it, and make mobilization and hiring decisions against that forecast rather than the P&L.",
    ],
  },
  {
    slug: "s-corp-salary-question",
    title: "The S-Corporation Salary Question: What 'Reasonable Compensation' Actually Means",
    excerpt:
      "Taking too little salary from your S-corporation is an IRS audit trigger — and the penalty math is worse than most owners expect. Here is how the standard works and how advisors document it.",
    category: "Business Advisory",
    date: "July 22, 2024",
    author: "Priya Desai",
    readTime: "7 min read",
    imageSrc:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80&auto=format&fit=crop",
    body: [
      "The S-corporation tax structure is one of the most powerful tools available to small and mid-size business owners — but it comes with a rule that the IRS enforces aggressively: shareholder-employees must pay themselves a reasonable salary before taking distributions.",
      "The reason this matters is payroll taxes. W-2 wages are subject to 15.3% in combined Social Security and Medicare taxes (split between employer and employee). Distributions from an S-corporation are not. So the incentive to minimize salary and maximize distributions is obvious — and the IRS is well aware of it.",
      "The standard the IRS applies is not a formula. It is a facts-and-circumstances test: what would an arm's-length employer pay someone else to perform the same services in the same market? The most commonly cited factors include the nature of the duties performed, the time and effort devoted to the business, compensation paid to non-shareholder employees in comparable roles, what comparable companies in the same industry pay, and the history and size of the business.",
      "Advisors document reasonable compensation decisions using several sources: BLS Occupational Employment and Wage Statistics, industry-specific salary surveys, and RCReports — a software tool that generates defensible salary estimates for owner-operators based on their documented duties and market. The documentation matters because if the IRS reclassifies distributions as wages, they assess back payroll taxes, penalties, and interest — often several years' worth.",
      "The practical guidance is not to minimize salary to the lowest defensible number. It is to set salary at a genuinely reasonable level for your role, take the rest as distributions, and document the basis. An advisor who actively monitors this annually is protecting you from a problem that only surfaces at the worst possible time.",
    ],
  },
  {
    slug: "fractional-cfo-right-time",
    title: "When Is the Right Time to Hire a Fractional CFO?",
    excerpt:
      "Revenue is not the best trigger. The right signal is when financial complexity outpaces your capacity to manage it — and when the cost of a wrong decision exceeds the cost of the advice.",
    category: "Business Advisory",
    date: "May 8, 2024",
    author: "Priya Desai",
    readTime: "5 min read",
    imageSrc:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&q=80&auto=format&fit=crop",
    body: [
      "The most common question we hear from growing business owners about fractional CFO services is: 'Am I at the right stage for this?' The honest answer is that revenue is not the right threshold. A $3M professional services firm with a single revenue stream and simple contracts may not need fractional CFO support. A $2M construction company with multi-year projects, a bonding requirement, and a line of credit renewal coming up almost certainly does.",
      "The better question is whether you are making decisions of meaningful financial consequence without structured financial analysis. That includes decisions about hiring, pricing, capital equipment, lines of credit, ownership structure, and whether to take on a new type of work or client. When those decisions are being made primarily on gut feel or incomplete P&L data, you are operating with an information disadvantage.",
      "A fractional CFO engagement is not a bookkeeping upgrade. It is a thinking partner for financial decisions — someone who builds the models, frames the options, and helps you see second-order consequences that are easy to miss when you are running a business day-to-day. The value is in the questions they ask before a commitment is made, not in the reports they produce after.",
      "Three signals reliably indicate readiness. First, you are preparing for a significant transaction — a line of credit, an acquisition, a partner buyout, or a capital raise — and the counterparty will expect financial sophistication you do not currently have internally. Second, you have a controller or senior bookkeeper but no one in the business thinking strategically about the numbers. Third, you have made at least one expensive financial decision in the past two years that better analysis would have changed.",
      "The right entry point for most businesses is a scoped engagement: a defined project (budget build, cash flow model, board deck) with a clear deliverable, rather than an open-ended retainer. That gives you a low-risk way to evaluate fit and determine whether ongoing support makes sense.",
    ],
  },
];

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
export const SERVICES: ContentItem[] = [
  {
    slug: "tax-planning-preparation",
    title: "Tax Planning & Preparation",
    tagline: "Proactive strategies that keep more of your money where it belongs.",
    summary:
      "Year-round tax advisory and accurate preparation for businesses and individuals who want to stay ahead of the code, not react to it.",
    overview: [
      "Most firms prepare your taxes after the year is done. We work with you throughout the year to identify opportunities before they close — entity structure, timing of income and deductions, retirement contributions, depreciation elections, and credits that are easy to miss without a proactive advisor in your corner.",
      "Our preparers are experienced across federal, state, and local requirements, including multi-state filings and the specific complexities that come with business ownership. We translate the return into plain language so you understand every number we sign off on.",
      "When tax law changes — and it does, regularly — we proactively reach out to clients who are affected and explain what it means for their specific situation. You should never learn about a tax change from the news before hearing from us.",
    ],
    highlights: [
      "Individual and business tax return preparation (federal + multi-state)",
      "Proactive year-round planning to minimize liability",
      "Entity structure analysis and optimization",
      "Retirement and deferred compensation planning",
      "IRS and state notice response and representation",
      "Tax projections and quarterly estimated payment guidance",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80&auto=format&fit=crop",
  },
  {
    slug: "bookkeeping-accounting",
    title: "Bookkeeping & Accounting",
    tagline: "Clean, current books — every month, without chasing your accountant.",
    summary:
      "Accurate transaction processing, monthly close packages, and financials you can actually use to run your business.",
    overview: [
      "Messy or delayed books create a fog over your business. You make pricing decisions, hiring decisions, and investment decisions without knowing whether you can actually afford them. Our bookkeeping service eliminates that fog.",
      "We handle transaction categorization, bank and credit card reconciliations, accounts payable and receivable tracking, and a monthly close package delivered on a predictable schedule. Every month you receive a P&L, balance sheet, and a brief narrative explaining what moved and why.",
      "Our work integrates cleanly with QuickBooks, Xero, and other common platforms. We come to you — there is no software to learn or dashboards to navigate on your end unless you want them.",
    ],
    highlights: [
      "Full-service monthly bookkeeping and close",
      "Bank and credit card reconciliation",
      "Accounts payable and receivable management",
      "Monthly financial package with plain-language summary",
      "Payroll journal entry integration",
      "Year-end preparation and tax-ready financials",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80&auto=format&fit=crop",
  },
  {
    slug: "audit-assurance",
    title: "Audit & Assurance",
    tagline: "Independent verification that builds trust with lenders, investors, and boards.",
    summary:
      "Audits, reviews, and compilations delivered with clarity and minimal disruption to your operations.",
    overview: [
      "Whether you need an audit for a lender, a review for a bonding company, or a compilation for internal governance, we deliver assurance services that meet the standard required and communicate the results in terms your stakeholders can act on.",
      "Our audit process is thorough but efficient. We do the work to understand your business and your accounting systems before fieldwork begins, so we ask the right questions the first time and do not create months of back-and-forth.",
      "For nonprofit organizations and government-funded entities, we handle Single Audits under Uniform Guidance (formerly OMB Circular A-133), including the compliance testing that standard financial audits do not cover.",
    ],
    highlights: [
      "Financial statement audits (GAAS)",
      "Reviews and compilations",
      "Single Audits / Uniform Guidance for nonprofits",
      "Internal control assessment and recommendations",
      "Agreed-upon procedures engagements",
      "Audit preparation and readiness consulting",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80&auto=format&fit=crop",
  },
  {
    slug: "advisory-cfo-services",
    title: "Advisory & CFO Services",
    tagline: "Senior financial leadership without the full-time overhead.",
    summary:
      "Fractional CFO and advisory services that give growing businesses the strategic financial guidance they need at any stage.",
    overview: [
      "A great CFO changes how a business makes decisions. They model scenarios, ask the uncomfortable questions before a commitment is made, and turn financial data into a competitive advantage. For most growing businesses, a full-time CFO is not the right hire yet — but that does not mean you should go without that thinking.",
      "Our fractional CFO engagements are structured around your actual needs. That might mean monthly strategy sessions, board package preparation, a budget and forecast build, or being available when a significant transaction or decision requires financial expertise you do not have internally.",
      "We also support businesses going through transitions: preparing for a sale, negotiating with lenders, raising capital, bringing on investors, or restructuring after a difficult period. These moments require advisors who understand both the numbers and what they mean for the business.",
    ],
    highlights: [
      "Fractional CFO and controller engagements",
      "Annual budgeting and rolling forecast models",
      "Cash flow forecasting and liquidity management",
      "Board and investor reporting packages",
      "M&A financial due diligence support",
      "Banking relationship management and debt structuring",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80&auto=format&fit=crop",
  },
  {
    slug: "payroll-services",
    title: "Payroll Services",
    tagline: "Accurate, on-time payroll — every pay period, without the headache.",
    summary:
      "Full-service payroll processing, tax filing, and compliance for businesses that want payroll handled right and off their plate.",
    overview: [
      "Payroll mistakes are expensive and demoralizing. Employees notice a late or incorrect paycheck immediately, and the IRS deposits penalty is unforgiving on late tax payments. Our payroll service eliminates both risks.",
      "We handle payroll processing for all pay frequencies, direct deposit setup, garnishment calculations, benefit deductions, and the full suite of federal and state payroll tax filings — 941, 940, W-2s, 1099s, and state equivalents. You tell us who worked and how much they earned. We handle everything else.",
      "For clients with existing payroll platforms, we provide oversight, reconciliation, and tax filing support without requiring you to switch systems. For clients starting fresh, we set up a clean, efficient process from day one.",
    ],
    highlights: [
      "Weekly, bi-weekly, semi-monthly, and monthly payroll",
      "Direct deposit and pay card processing",
      "Federal and state payroll tax deposits and filings",
      "W-2, 1099, and year-end reporting",
      "New hire reporting and garnishment administration",
      "Workers' compensation audit support",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80&auto=format&fit=crop",
  },
  {
    slug: "estate-trust-planning",
    title: "Estate & Trust Planning",
    tagline: "Protect what you've built and ensure it reaches the right people.",
    summary:
      "Tax-efficient estate strategies and trust accounting for individuals and families who want their wealth transferred intentionally.",
    overview: [
      "Estate planning is not just for the very wealthy. Anyone with a business, real estate, retirement accounts, or dependents who rely on them has a meaningful estate planning need. We work with individuals and families to structure ownership and transfers in ways that minimize estate and gift tax while achieving the personal goals that matter to them.",
      "We prepare estate and gift tax returns (Forms 706 and 709), fiduciary income tax returns for trusts and estates (Form 1041), and coordinate with your estate planning attorney on the tax consequences of proposed structures before documents are signed.",
      "For trustees and executors who have responsibility for an existing trust or estate, we provide the accounting, record-keeping, and tax compliance support needed to fulfill fiduciary obligations correctly.",
    ],
    highlights: [
      "Estate and gift tax return preparation (Forms 706, 709)",
      "Trust and estate income tax returns (Form 1041)",
      "Fiduciary accounting for trustees and executors",
      "Business succession planning and valuation coordination",
      "Gifting strategy and annual exclusion planning",
      "Coordination with estate attorneys on trust structures",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80&auto=format&fit=crop",
  },
];

// ---------------------------------------------------------------------------
// Industries
// ---------------------------------------------------------------------------
export const INDUSTRIES: ContentItem[] = [
  {
    slug: "construction-contractors",
    title: "Construction & Contractors",
    tagline: "Accounting built for the unique timing and complexity of construction.",
    summary:
      "Job costing, percentage-of-completion, bonding support, and tax strategy for general contractors, subcontractors, and specialty trades.",
    overview: [
      "Construction accounting is different. Revenue recognition, job costing, retainage, equipment depreciation, and the cyclical nature of project-based cash flow create complexity that general-purpose accounting misses. We have deep experience with the accounting standards and tax rules that apply to your industry.",
      "We work with general contractors, specialty subcontractors, and owner-operators across commercial, residential, and civil construction. Our clients use percentage-of-completion and completed contract methods — we help you choose the right one and apply it correctly.",
      "For contractors who carry bonds, we understand what surety companies want to see and can help you present your financials in a way that supports your bonding capacity.",
    ],
    highlights: [
      "Job costing and work-in-progress (WIP) reporting",
      "Percentage-of-completion and completed-contract method",
      "Retainage tracking and billing support",
      "Equipment depreciation and Section 179 planning",
      "Bonding and surety financial statement support",
      "Contractor payroll and certified payroll reporting",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format&fit=crop",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    tagline: "Tax-efficient strategies for investors, developers, and property managers.",
    summary:
      "Entity structuring, cost segregation, 1031 exchanges, and passive activity rules — handled by advisors who know real estate inside out.",
    overview: [
      "Real estate offers some of the most powerful tax advantages available to any investor — but only if you structure ownership correctly, time transactions thoughtfully, and understand the passive activity rules that govern how losses flow through. We work with residential and commercial investors, developers, and property management companies who want to capture every available benefit.",
      "Cost segregation studies, 1031 like-kind exchanges, opportunity zone investments, and the qualified business income deduction all require specialized knowledge and timely action. We integrate tax planning into your investment decisions, not just your filings.",
      "For real estate professionals who materially participate and meet the IRS definition, the rules around passive loss limitations change significantly. We help you document participation, structure your activities, and apply the rules in your favor.",
    ],
    highlights: [
      "Entity structure analysis for real estate holdings",
      "Cost segregation study coordination",
      "1031 like-kind exchange compliance and planning",
      "Passive activity and at-risk rules",
      "Real estate professional status qualification",
      "Depreciation recapture and disposition planning",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80&auto=format&fit=crop",
  },
  {
    slug: "healthcare-medical-practices",
    title: "Healthcare & Medical Practices",
    tagline: "Financial clarity for practices that are too busy saving lives to chase numbers.",
    summary:
      "Practice accounting, physician compensation planning, and compliance support for medical, dental, and specialty healthcare practices.",
    overview: [
      "Running a medical practice is running a business — one with complex billing, regulatory requirements, and unique compensation structures. Our healthcare clients include independent physicians, group practices, dental offices, physical therapy practices, and other specialty providers who need a financial partner who understands their environment.",
      "Physician compensation plans, buy-in and buy-out structures, S-corporation salary optimization, retirement plan design, and the specific tax considerations around practice ownership are areas we handle regularly. We also support practices going through ownership transitions, associate buy-ins, or affiliation negotiations.",
      "We understand HIPAA compliance context and are careful about how we handle practice data. We work alongside your practice management and billing systems without requiring you to change platforms.",
    ],
    highlights: [
      "Medical practice entity structuring and buy-ins",
      "Physician and owner compensation planning",
      "S-corporation salary optimization for practice owners",
      "Retirement plan design and administration support",
      "Practice acquisition and transition due diligence",
      "Compliance with medical practice financial regulations",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80&auto=format&fit=crop",
  },
  {
    slug: "manufacturing-distribution",
    title: "Manufacturing & Distribution",
    tagline: "Cost accounting and tax planning for businesses that make and move things.",
    summary:
      "Inventory valuation, LIFO/FIFO analysis, COGS accuracy, and domestic production incentives for manufacturers and distributors.",
    overview: [
      "Manufacturers and distributors face accounting complexity that service businesses do not: inventory valuation methods, work-in-process, overhead allocation, standard costing, and the interplay between inventory accounting and tax. Getting this right is the difference between accurate margins and financial statements that mislead you.",
      "We work with clients across light manufacturing, custom fabrication, food and beverage production, and wholesale distribution. Our advisors understand the Section 199A qualified business income deduction, R&D credits available to manufacturers, bonus depreciation on equipment, and the LIFO election for businesses that hold inventory.",
      "For clients with multi-state sales, we handle nexus analysis, sales tax compliance, and apportionment calculations across the states where you have customers or operations.",
    ],
    highlights: [
      "Inventory costing and valuation (LIFO, FIFO, average cost)",
      "COGS and gross margin analysis",
      "Section 199A qualified production activities deduction",
      "R&D tax credit identification and documentation",
      "Equipment depreciation and Section 179 planning",
      "Multi-state nexus and sales tax compliance",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1200&q=80&auto=format&fit=crop",
  },
  {
    slug: "nonprofit-organizations",
    title: "Nonprofit Organizations",
    tagline: "Compliance and financial stewardship for organizations built around mission.",
    summary:
      "Form 990 preparation, single audits, grant compliance, and financial governance support for nonprofits of all sizes.",
    overview: [
      "Nonprofit financial management carries accountability to donors, grantors, boards, and the public that for-profit accounting does not. The Form 990 is a public document that donors and watchdog organizations read carefully. Internal controls and financial policies matter to grant committees. We help nonprofits meet these obligations clearly and confidently.",
      "We serve operating nonprofits, foundations, and public charities across a range of missions and sizes — from community organizations with volunteer boards to established institutions with professional staff and complex grant portfolios. Our experience includes federated organizations, membership associations, and pass-through grant entities.",
      "For nonprofits receiving federal or state funding above the Single Audit threshold, we provide the compliance audit required under Uniform Guidance. We also help smaller organizations build toward audit readiness so a required audit does not become a crisis.",
    ],
    highlights: [
      "Form 990 preparation (990, 990-EZ, 990-PF)",
      "Single Audit / Uniform Guidance compliance",
      "Grant accounting and financial reporting to funders",
      "Internal controls assessment and policy development",
      "Board financial governance support",
      "Unrelated business income (UBIT) analysis",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1200&q=80&auto=format&fit=crop",
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    tagline: "Accounting for firms that bill by the hour and live on relationship capital.",
    summary:
      "Owner compensation planning, partnership accounting, and tax strategy for law firms, consultants, architects, and other professional service firms.",
    overview: [
      "Professional service firms — law firms, consulting practices, architecture and engineering firms, marketing agencies, and others — share common financial characteristics: high margins, low fixed capital, compensation-driven cost structures, and owners whose personal tax situation is inseparable from the business.",
      "We work with professional service firm owners on the questions that matter most to them: how to structure compensation, how to optimize S-corporation elections and salary levels, how to build and maintain retirement benefits, and how to position the practice for an eventual sale or transition.",
      "Partnership and LLC accounting, capital account maintenance, guaranteed payment structuring, and partner distributions are areas we handle on a regular basis. We also support firms growing through lateral hires, office expansions, or practice group acquisitions.",
    ],
    highlights: [
      "S-corporation and partnership tax optimization",
      "Owner and partner compensation structuring",
      "Capital account maintenance for partnerships and LLCs",
      "Retirement plan design (SEP, SIMPLE, defined benefit)",
      "Buy-sell agreement tax implications",
      "Practice valuation and transition planning",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200&q=80&auto=format&fit=crop",
  },
];

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------
export const TEAM: TeamMember[] = [
  {
    name: "Katherine Albright",
    title: "Managing Partner",
    bio: "Katherine founded Northcrest after fifteen years in regional public accounting. She leads the firm's tax advisory and strategic growth practices and works directly with owner-operated businesses navigating transitions, acquisitions, and generational planning.",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=600&fit=crop&crop=faces&auto=format&q=80",
  },
  {
    name: "Marcus Chen",
    title: "Partner, Audit & Assurance",
    bio: "Marcus oversees the firm's audit practice, with a focus on nonprofit and government-funded organizations. He is a licensed CPA and has led Single Audit engagements across a wide range of federal programs.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=faces&auto=format&q=80",
  },
  {
    name: "Priya Desai",
    title: "Partner, Advisory Services",
    bio: "Priya leads the firm's fractional CFO and advisory engagements. She spent eight years in corporate finance before transitioning to public accounting and brings an operator's perspective to every client relationship.",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop&crop=faces&auto=format&q=80",
  },
  {
    name: "Thomas Reeves",
    title: "Senior Manager, Tax",
    bio: "Thomas specializes in real estate taxation, including cost segregation, 1031 exchanges, and partnership structures. He works with real estate investors and developers across residential and commercial asset classes.",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=600&fit=crop&crop=faces&auto=format&q=80",
  },
  {
    name: "Sandra Osei",
    title: "Senior Manager, Accounting",
    bio: "Sandra manages the firm's bookkeeping and monthly accounting practice. She has built reporting systems for clients ranging from single-owner service businesses to multi-entity manufacturing operations.",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=600&fit=crop&crop=faces&auto=format&q=80",
  },
  {
    name: "James Whitfield",
    title: "Manager, Tax & Payroll",
    bio: "James handles tax compliance and payroll services for the firm's small business clients. He is a licensed Enrolled Agent with experience representing clients before the IRS on examination and collections matters.",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=600&fit=crop&crop=faces&auto=format&q=80",
  },
  {
    name: "Anika Patel",
    title: "Senior Associate, Advisory",
    bio: "Anika supports fractional CFO engagements with financial modeling, budget builds, and board-ready reporting packages. She holds an MBA and has a background in SaaS and technology-enabled service businesses.",
    photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=600&fit=crop&crop=faces&auto=format&q=80",
  },
  {
    name: "David Laurence",
    title: "Associate, Audit & Tax",
    bio: "David joined Northcrest after completing his accounting degree and is working toward his CPA licensure. He contributes to audit fieldwork and individual tax preparation under senior supervision.",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop&crop=faces&auto=format&q=80",
  },
];
