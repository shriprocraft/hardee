// All site copy lives here.
// ORIGINAL = copied word for word from hardee.com.au (see source/). Do not edit without the client's approval.
// Everything else is NEW supporting copy that still needs the client's approval (see CONTENT-MAP.md).

export const BIZ = {
  name: 'Hardee Mortgage Solutions',
  url: 'https://hardee.com.au',
  broker: 'Jay Arumugam',
  phone: '+61 402 034 287',
  tel: '+61402034287',
  email: 'jay@hardee.com.au',
  locality: 'Denham Court',
  region: 'NSW',
  postcode: '2565',
  whatsapp: '61469028212',
  social: {
    Facebook: 'https://www.facebook.com/Hardeemortgage',
    Instagram: 'https://instagram.com/jayaprakasharumugam',
    LinkedIn: 'https://www.linkedin.com/in/jayaprakash-arumugam-24521b275/',
  },
  ga4Id: '', // set to "G-XXXXXXX" to enable Google Analytics 4
};

export const ORIGINAL = {
  tagline: 'Your Path to Homeownership.',
  strap: 'Building Trust, Delivering Quality',
  about: [
    'Hardee Mortgage Solutions is a new, energetic finance company situated in Sydney founded by Jay Arumugam that specialises in finding the best home financing options from a network of 30+ trustworthy lending institutions.',
    'Mortgages can be one of your biggest assets and we guarantee to give you competent guidance that is ethical and best suits your objectives and financial situation.',
    'We are determined to provide you the best possible service at all times by searching for the best offers tailored to your needs and circumstances.',
    'We view our customers as lifelong clients. Your immediate demands will be met, we’ll also take future needs into account. We want you to have the assurance that the person you are dealing with has both your present and future interests in mind.',
  ],
  servicesIntro: 'We are determined to provide you the best possible service at all times',
  reviewsIntro: 'It’s always a joy to hear that the work I do has positively impacted our clients and that they are happy to share their experience.',
  contactIntro: 'Make a free consultation with our expert team to solve your prolems.',
  disclaimer: '“The information provided on this site is on the understanding that it is for illustrative and discussion purposes only. Whilst all care and attention is taken in its preparation any party seeking to rely on its content or otherwise should make their own enquiries and research to ensure its relevance to your specific personal and business requirements and circumstances. Terms, conditions, fees and charges may apply. Normal lending criteria apply. Rates subject to change. Approved applicants only.”',
  products: {
    home: 'Bridging Loan, Construction Loan, Fixed vs Variable Home Loan, Interest Only Home Loan...',
    personal: 'Fixed Rate Personal Loan, Variable Rate Personal Loan & Secured Personal Loan.',
    car: 'Standard Loan, Commercial Hire Purchase, Finance Lease & Novated Lease.',
    equipment: 'Asset Lease, Commercial Chattel Mortgage, Equipment Rental & Cashflow Funding.',
    business: 'Business line of credit & Business Term Loans',
    commercial: 'How do I get a commercial loan & Reason for getting a commercial loan',
  },
  construction: ['Construction Loan', 'A construction loan is a specialised loan that assists you in meeting the one-of-a-kind needs of ongoing payments during the construction process. The primary distinction between a construction loan and a traditional home loan is that a construction loan allows you to draw down on the loan balance, whereas a traditional home loan is made available to the borrower in one lump sum.'],
  bridging: ['Bridging Loan', 'If you are buying a new home while still trying to sell your old one, you may want to consider a bridging loan. A bridging loan is a short-term loan that allows you up to 6 months to sell your existing property, easing the transition to your new home.'],
  fixedPersonal: ['Fixed Rate Personal Loan', 'A fixed-rate personal loan ensures financial security in the future. The loan terms are fixed, so you can plan for the future knowing that your interest rate and minimum repayment amounts will not change.'],
  standard: ['Standard Loan', 'The financier lends the customer money to purchase a new or used car. It is the simplest of loans, but you must be financially stable and prepared to incur some additional costs. It can be either secured or unsecured (higher interest rate). Because the vehicle serves as collateral for the loan, the financier will require that it be fully insured.'],
  assetLease: ['Asset Lease', 'The financier purchases the equipment with an asset lease, but your company can use it while paying the financier a monthly repayment for the duration of the lease term. When this term expires, you will have the option of paying a residual amount, which will give you total ownership of the equipment, refinancing the residual to continue the lease, or selling the equipment and starting a new lease with new equipment.'],
  termLoans: ['Business Term Loans', 'A business term loan is similar to a personal loan, mortgage, or other types of loans that you are likely to be familiar with. You borrow a lump sum and repay it monthly at a fixed interest rate for a set period of time.'],
  lineOfCredit: ['Business line of credit', 'A business line of credit is similar to a credit card in that funds can be drawn and repaid as needed (up to the credit limit). It means that instead of paying interest on the entire credit amount, you only pay interest on the amount you use.'],
  commercial: 'Commercial loan often referred to as business loans, can be used for funding a commercial property, buying new equipment, increasing your working capital or funding other business activities.',
  howCommercial: ['How do I get a commercial loan', 'To get commercial loan you will need to have a good reason and financial to back it, it can include buying commercial property or purchasing a business.'],
  whyCommercial: ['Reason for getting a commercial loan', 'These business loans are often used for buying commercial property such as office, industrial or retail space. The commercial properties have higher vacancy periods than residential properties.'],
};

const O = ORIGINAL;
const faq = (q, a) => ({ q, a });

// FAQs are NEW (the live site only has placeholder FAQs).
export const GENERAL_FAQS = [
  faq('What does a mortgage broker do?', 'A mortgage broker talks through your goals and financial situation, compares loan options from the lenders they work with, and helps you prepare and lodge your application.'),
  faq('What documents are usually needed for a loan application?', 'Lenders commonly ask for photo identification, evidence of income, recent bank statements and details of your existing debts and living expenses. The exact list depends on the lender and the loan.'),
  faq('Does making an enquiry mean my loan is approved?', 'No. An enquiry is the start of a conversation. Every application is assessed by the lender, and normal lending criteria, terms, conditions, fees and charges apply.'),
  faq('How do I get started?', `Call ${BIZ.broker} on ${BIZ.phone}, email ${BIZ.email} or send an enquiry through the contact page.`),
];

export const SERVICES = [
  {
    slug: 'home-loans', nav: 'Home Loans', img: 'keys', alt: 'House-shaped key ring being handed to a new owner',
    title: 'Home Loan Broker Sydney | Hardee Mortgage Solutions',
    desc: 'Home loan broker for Sydney and South-West Sydney. Construction, bridging, fixed, variable and interest only home loan options with Hardee Mortgage Solutions.',
    h1: 'Home Loan Broker in Sydney', card: 'Home Loan', blurb: O.products.home,
    lead: 'Home loan assistance and consultation for buyers in Denham Court, South-West Sydney and across Sydney.',
    original: [['Home loan options', [O.products.home]], [O.construction[0], [O.construction[1]]], [O.bridging[0], [O.bridging[1]]]],
    added: [
      ['Comparing home loan options', ['Home loans differ in interest rate type, repayment type, fees and features. We help you compare options from lenders in our network against what you need now and what you expect to need later.']],
      ['Application and pre-approval assistance', ['A pre-approval gives you an indication of how much a lender may be prepared to lend before you make an offer. It is conditional, and the lender makes the final decision after a full assessment. We help you gather documents and prepare your application.']],
    ],
    faqs: [
      faq('What is the difference between a fixed and a variable rate?', 'A fixed rate stays the same for an agreed period. A variable rate can move up or down during the loan. Fees and features often differ between the two.'),
      faq('What is an interest only home loan?', 'For an agreed period you pay only the interest, so the amount you owe does not reduce. Repayments usually rise when the interest only period ends.'),
    ],
    related: ['first-home-buyer-loans', 'home-loan-refinancing', 'investment-property-loans'],
  },
  {
    slug: 'first-home-buyer-loans', nav: 'First Home Buyer Loans', img: 'home-loan', alt: 'House keys held in front of a small wooden house',
    title: 'First Home Buyer Broker Sydney | Hardee Mortgage Solutions',
    desc: 'First home buyer mortgage broker in Sydney. Understand deposits, borrowing capacity, pre-approval and the application process before you buy.',
    h1: 'First Home Buyer Mortgage Broker in Sydney', card: 'First Home Buyer Loan', blurb: 'Deposit, borrowing capacity and pre-approval help for your first purchase.',
    lead: O.tagline,
    original: [],
    added: [
      ['Buying your first home', ['Your first loan raises a lot of questions at once. We walk through your budget, your options and each step of the application so you know what to expect.']],
      ['Deposit requirements', ['The deposit a lender asks for depends on the lender, the property and your circumstances. A smaller deposit can mean extra costs such as lenders mortgage insurance. Remember to budget for purchase costs as well as the deposit.']],
      ['Borrowing capacity', ['Lenders look at your income, expenses, existing debts and credit history. Our <a href="/calculators/borrowing-capacity/">borrowing capacity calculator</a> gives an illustrative starting point.']],
      ['Government schemes', null],
      ['Pre-approval and application', ['Pre-approval is a conditional indication from a lender. After you find a property, the lender assesses the full application and values the property before giving formal approval.']],
    ],
    faqs: [
      faq('When should a first home buyer talk to a broker?', 'Early, before you start making offers. It gives you time to understand your budget and fix anything that could affect an application.'),
      faq('Is pre-approval a guarantee?', 'No. Pre-approval is conditional and can change if your circumstances, the property or lender policy change.'),
    ],
    related: ['home-loans', 'home-loan-refinancing', 'investment-property-loans'],
  },
  {
    slug: 'home-loan-refinancing', nav: 'Refinancing', img: 'commercial-loan', alt: 'Two people reviewing loan documents at a table',
    title: 'Mortgage Refinancing Sydney | Hardee Mortgage Solutions',
    desc: 'Mortgage refinance broker in Sydney. Compare rates, fees and loan features, and consider home equity and debt consolidation options.',
    h1: 'Mortgage Refinance Broker in Sydney', card: 'Refinancing', blurb: 'Review your current loan and compare your refinance options.',
    lead: 'A home loan that suited you a few years ago may not suit you now. We help you review it.',
    original: [],
    added: [
      ['Why borrowers consider refinancing', ['Common reasons include looking for a different rate or lower fees, wanting features such as an offset account or redraw, changing the loan structure, or accessing equity.']],
      ['Comparing rates, fees and features', ['A lower headline rate is not the whole picture. Exit fees, break costs on a fixed loan, application fees and the length of the new loan all affect whether switching is worthwhile.']],
      ['Home equity', ['Equity is the difference between what your property is worth and what you owe. A lender decides how much of it can be borrowed against after valuing the property and assessing your situation.']],
      ['Debt consolidation', ['Rolling other debts into a home loan can lower monthly repayments, but spreading them over a longer term can increase the total interest you pay. It is not suitable for everyone.']],
      ['The refinancing process', ['We review your current loan, compare options, prepare the application, and the new lender arranges valuation, approval and settlement of the old loan.']],
    ],
    faqs: [
      faq('Will refinancing always save money?', 'No. It depends on the rate, fees, break costs and how long you keep the new loan. We compare the full cost before you decide.'),
      faq('Can I refinance during a fixed rate period?', 'Usually yes, but the lender may charge break costs. Ask your current lender for the figure first.'),
    ],
    related: ['home-loans', 'investment-property-loans', 'personal-loans'],
  },
  {
    slug: 'investment-property-loans', nav: 'Investment Property Loans', img: 'handshake', alt: 'Handshake on a property purchase',
    title: 'Investment Property Loans NSW | Hardee Mortgage Solutions',
    desc: 'Investment property loan broker in Sydney. Residential investment loan structures, interest only and principal and interest options, and what lenders ask for.',
    h1: 'Investment Property Loan Broker in Sydney', card: 'Investment Loan', blurb: 'Loan structures for buying or expanding a residential investment.',
    lead: 'Finance assistance for residential property investors in New South Wales.',
    original: [],
    added: [
      ['Residential investment loans', ['Lenders assess investment loans with rental income and holding costs in mind, and rates and deposit requirements can differ from owner-occupied loans.']],
      ['Loan structures and repayment types', ['Principal and interest repayments reduce the balance over time. Interest only repayments, where a lender offers them, apply for a set period and do not reduce the balance.']],
      ['Things to weigh up', ['Consider vacancy periods, maintenance, rate rises and your cash buffer. Ask a registered tax agent about tax matters; this website does not give tax advice.']],
      ['What lenders usually ask for', ['Proof of income, existing loan statements, expected rental income and details of the property.']],
    ],
    faqs: [
      faq('Can I use equity to buy an investment property?', 'It may be possible. The lender values your property and assesses your ability to repay before allowing equity to be used.'),
    ],
    related: ['home-loans', 'home-loan-refinancing', 'commercial-loans'],
  },
  {
    slug: 'commercial-loans', nav: 'Commercial Loans', img: 'commercial-loan', alt: 'Business people signing commercial loan documents',
    title: 'Commercial Finance Broker Sydney | Hardee Mortgage Solutions',
    desc: 'Commercial finance broker in Sydney for office, industrial and retail property purchases, working capital and other business activities.',
    h1: 'Commercial Finance Broker in Sydney', card: 'Commercial Loan', blurb: O.products.commercial,
    lead: O.commercial,
    original: [['Commercial loans', [O.commercial]], [O.howCommercial[0], [O.howCommercial[1]]], [O.whyCommercial[0], [O.whyCommercial[1]]]],
    added: [
      ['Loan requirements and process', ['Lenders generally review business financials, the purpose of the loan, the property or asset offered as security and your repayment capacity. We help you put the information together and submit it.']],
    ],
    faqs: [
      faq('How is a commercial loan different from a home loan?', 'It is used for business or commercial property purposes, and lenders usually apply different deposit, term and assessment rules.'),
    ],
    related: ['business-loans', 'vehicle-equipment-finance', 'investment-property-loans'],
  },
  {
    slug: 'business-loans', nav: 'Business Loans', img: 'business-loan', alt: 'Business finance planning',
    title: 'Business Loan Broker NSW | Hardee Mortgage Solutions',
    desc: 'Business loan broker in NSW. Business term loans and business line of credit for working capital and growth.',
    h1: 'Business Loan Broker in NSW', card: 'Business Loan', blurb: O.products.business,
    lead: O.products.business,
    original: [[O.termLoans[0], [O.termLoans[1]]], [O.lineOfCredit[0], [O.lineOfCredit[1]]]],
    added: [
      ['Assessment and application', ['Expect to provide business financial statements or tax returns, bank statements, ABN details and the purpose of the funds. Requirements vary by lender and by the amount requested.']],
    ],
    faqs: [
      faq('Term loan or line of credit?', 'A term loan suits a known, one-off cost. A line of credit suits cash flow that goes up and down, because interest applies to the amount used.'),
    ],
    related: ['commercial-loans', 'vehicle-equipment-finance', 'personal-loans'],
  },
  {
    slug: 'vehicle-equipment-finance', nav: 'Vehicle & Equipment Finance', img: 'car-loan', img2: 'equipment-loan', alt: 'New car with a red ribbon in a showroom',
    title: 'Equipment Finance Sydney | Hardee Mortgage Solutions',
    desc: 'Car and equipment finance broker in Sydney. Standard car loans, hire purchase, finance and novated leases, chattel mortgage and asset leases.',
    h1: 'Vehicle and Equipment Finance Broker in Sydney', card: 'Car & Equipment Loan', blurb: O.products.equipment,
    lead: 'Car loans and equipment finance for individuals and businesses.',
    original: [['Car finance', [O.products.car]], [O.standard[0], [O.standard[1]]], ['Equipment finance', [O.products.equipment]], [O.assetLease[0], [O.assetLease[1]]]],
    added: [
      ['Application process', ['Tell us what you want to finance and how you will use it. We compare options, then help you provide the quote or invoice and the supporting documents the financier asks for.']],
    ],
    faqs: [
      faq('Which suits a business: lease or chattel mortgage?', 'They treat ownership differently, and the tax treatment differs too. We can explain the finance side; ask your accountant about tax.'),
    ],
    related: ['business-loans', 'commercial-loans', 'personal-loans'],
  },
  {
    slug: 'personal-loans', nav: 'Personal Loans', img: 'personal-loan', alt: 'Personal finance planning',
    title: 'Personal Loan Assistance Sydney | Hardee Mortgage Solutions',
    desc: 'Personal loan broker in Sydney. Fixed rate, variable rate and secured personal loan options.',
    h1: 'Personal Loan Broker in Sydney', card: 'Personal Loan', blurb: O.products.personal,
    lead: O.products.personal,
    original: [['Personal loan options', [O.products.personal]], [O.fixedPersonal[0], [O.fixedPersonal[1]]]],
    added: [
      ['Eligibility and application', ['Lenders assess your income, expenses, debts and credit history. We help you choose an option and put the application together.']],
    ],
    faqs: [
      faq('What is a secured personal loan?', 'An asset is offered as security. This can affect the rate, and the lender may be able to take the asset if the loan is not repaid.'),
    ],
    related: ['vehicle-equipment-finance', 'home-loan-refinancing', 'business-loans'],
  },
];

// Listed in the brief but NOT confirmed as services: published as noindex holding pages, hidden from navigation and sitemap.
export const PENDING = [
  { slug: 'ndis-finance', name: 'NDIS Finance', needs: 'Confirmation that this service is offered, the exact product, eligibility rules, lender arrangements, permitted claims and compliance review.' },
  { slug: 'smsf-property-loans', name: 'SMSF Property Loans', needs: 'Confirmation that this service is offered, borrowing structures, lender requirements and financial, legal and tax compliance review.' },
  { slug: 'australian-home-loans-for-expats', name: 'Australian Home Loans for Expats', needs: 'Confirmation of accepted residency and visa categories, foreign income and currencies, deposit restrictions and authority to assist these applicants.' },
];

export const LOCATIONS = [
  { slug: 'denham-court', name: 'Denham Court', near: ['Leppington', 'Edmondson Park', 'Ingleburn'],
    intro: ['Hardee Mortgage Solutions’ head office address is Denham Court, NSW 2565, which makes this our home patch in South-West Sydney.', 'Denham Court sits between the established suburbs around Ingleburn and the newer estates around Leppington and Edmondson Park. Whether you are building, upgrading or reviewing an existing loan, you can speak directly with Jay.'],
    focus: ['home-loans', 'home-loan-refinancing', 'business-loans'] },
  { slug: 'liverpool', name: 'Liverpool', near: ['Casula', 'Prestons', 'Edmondson Park'],
    intro: ['Liverpool is the major commercial and health centre of South-West Sydney, with a mix of apartments, family homes and local businesses.', 'That mix means enquiries here can range from a first apartment to commercial premises. We help borrowers in Liverpool and nearby Casula and Prestons compare their options.'],
    focus: ['first-home-buyer-loans', 'commercial-loans', 'business-loans'] },
  { slug: 'campbelltown', name: 'Campbelltown', near: ['Ingleburn', 'Minto', 'Macquarie Fields'],
    intro: ['Campbelltown is a regional centre on the T8 rail line, serving households and businesses across the Macarthur area.', 'If you are buying your first home, replacing a car or reviewing a mortgage, we can talk through the finance with you.'],
    focus: ['first-home-buyer-loans', 'home-loan-refinancing', 'vehicle-equipment-finance'] },
  { slug: 'leppington', name: 'Leppington', near: ['Austral', 'Denham Court', 'Gregory Hills'],
    intro: ['Leppington is a fast-growing release area at the end of the South West Rail Link, with many house-and-land purchases and new builds.', 'Building works differently from buying an established home: a construction loan is drawn down in stages as work progresses.'],
    focus: ['home-loans', 'first-home-buyer-loans', 'vehicle-equipment-finance'] },
  { slug: 'ingleburn', name: 'Ingleburn', near: ['Minto', 'Macquarie Fields', 'Denham Court'],
    intro: ['Ingleburn combines established residential streets with one of the area’s larger industrial precincts.', 'Alongside home loans, local business owners can ask about equipment finance, business term loans and lines of credit.'],
    focus: ['vehicle-equipment-finance', 'business-loans', 'home-loans'] },
  { slug: 'edmondson-park', name: 'Edmondson Park', near: ['Prestons', 'Denham Court', 'Austral'],
    intro: ['Edmondson Park is a newer community built around its train station, with townhouses, apartments and new family homes.', 'Many buyers here are comparing a first purchase or reviewing the loan they took out when they moved in.'],
    focus: ['first-home-buyer-loans', 'home-loan-refinancing', 'personal-loans'] },
  { slug: 'sydney', name: 'Sydney', near: ['Liverpool', 'Campbelltown', 'Camden'],
    intro: ['Hardee Mortgage Solutions is a finance company situated in Sydney, working with a network of 30+ lending institutions.', 'Prices and property types vary widely across the city, so the right structure depends on your goals more than your postcode. Enquire by phone, email or the online form.'],
    focus: ['home-loans', 'investment-property-loans', 'commercial-loans'] },
  { slug: 'camden', name: 'Camden', near: ['Narellan', 'Oran Park', 'Gregory Hills'],
    intro: ['Camden has a historic town centre and rural fringe, with large new communities nearby at Oran Park and Gregory Hills.', 'Households moving within the area often ask how to manage the gap between buying and selling, which is where a bridging loan may be considered.'],
    focus: ['home-loans', 'home-loan-refinancing', 'investment-property-loans'] },
];

export const CATEGORIES = [
  ['home-loan-guides', 'Home Loan Guides'],
  ['first-home-buyer-guides', 'First Home Buyer Guides'],
  ['refinancing-guides', 'Refinancing Guides'],
  ['investment-finance-guides', 'Investment Finance Guides'],
  ['business-commercial-guides', 'Business and Commercial Finance'],
  ['vehicle-equipment-guides', 'Vehicle and Equipment Finance'],
];

// NEW draft articles. Set ARTICLES_APPROVED to true once reviewed: it removes the draft notice and allows indexing.
export const ARTICLES_APPROVED = false;
const a = (slug, cat, service, title, sections) => ({ slug, cat, service, title, sections });
export const ARTICLES = [
  a('choose-a-mortgage-broker-sydney', 'home-loan-guides', 'home-loans', 'How to Choose a Mortgage Broker in Sydney', [
    ['Check authorisation', 'Anyone giving credit assistance in Australia must hold an Australian credit licence or be a representative of a licensee. Ask for the Credit Guide, and check the details on the ASIC registers.'],
    ['Ask how options are compared', 'Ask which lenders are on the panel, how a shortlist is built and why a particular loan is being recommended.'],
    ['Ask how the broker is paid', 'Brokers are commonly paid by the lender. Any fee charged to you should be disclosed before you proceed.'],
    ['Look for clear communication', 'A good broker explains the steps, tells you what documents are needed and keeps you updated.']]),
  a('documents-required-for-a-home-loan', 'home-loan-guides', 'home-loans', 'What Documents Are Required for a Home Loan in Australia?', [
    ['Identity', 'Passport, driver licence or other identification the lender accepts.'],
    ['Income', 'Recent payslips and an income statement for employees. Self-employed applicants are usually asked for tax returns, notices of assessment and business financials.'],
    ['Savings, debts and expenses', 'Bank statements, credit card limits, existing loan statements and a realistic summary of living costs.'],
    ['The property', 'Once you have one: the contract of sale, and building contract and plans if you are constructing.']]),
  a('how-home-loan-pre-approval-works', 'home-loan-guides', 'home-loans', 'How Does Home Loan Pre-Approval Work?', [
    ['What it is', 'A conditional indication of how much a lender may lend, based on the information assessed so far.'],
    ['What it is not', 'It is not a guarantee. The lender still assesses the property and can decline if circumstances or policy change.'],
    ['How long it lasts', 'Pre-approvals expire. The period differs between lenders, so check yours before you bid.']]),
  a('fixed-vs-variable-home-loans', 'home-loan-guides', 'home-loans', 'Fixed vs Variable Home Loans: What Should You Know?', [
    ['Fixed rate', 'Repayments stay predictable for the fixed period. Extra repayments may be limited and break costs can apply if you leave early.'],
    ['Variable rate', 'Repayments can rise or fall. These loans often offer more flexibility, such as extra repayments or offset accounts.'],
    ['Splitting', 'Some lenders let you fix part of the loan and keep part variable.']]),
  a('how-much-deposit-for-your-first-home', 'first-home-buyer-guides', 'first-home-buyer-loans', 'How Much Deposit Do You Need to Buy Your First Home?', [
    ['It depends', 'Minimum deposits vary by lender and property. A deposit of 20% is a common point at which lenders mortgage insurance is not required.'],
    ['Smaller deposits', 'Some lenders accept less, usually with extra conditions or insurance costs. Government schemes may help eligible buyers; check the current rules on official government websites.'],
    ['Other costs', 'Allow for transfer duty (or any concession), legal fees, inspections and moving.']]),
  a('when-to-refinance-your-home-loan', 'refinancing-guides', 'home-loan-refinancing', 'When Should You Refinance Your Home Loan?', [
    ['Signs it is worth a review', 'Your fixed period is ending, your circumstances have changed, you need different features or you have not reviewed the loan in a while.'],
    ['Count the costs', 'Include discharge fees, break costs, new application fees and any insurance.'],
    ['Watch the term', 'Restarting a long loan term can increase total interest even at a lower rate.']]),
  a('how-mortgage-brokers-compare-lenders', 'refinancing-guides', 'home-loan-refinancing', 'How Do Mortgage Brokers Compare Different Lenders?', [
    ['Your situation first', 'Goals, income, deposit and plans narrow the field before rates are compared.'],
    ['Policy matters', 'Lenders differ in how they treat income types, property types and existing debts.'],
    ['Total cost and features', 'Rates, fees, comparison rates, offset, redraw and repayment flexibility are weighed together.']]),
  a('how-home-equity-can-be-used', 'investment-finance-guides', 'investment-property-loans', 'How Can Home Equity Be Used?', [
    ['What equity is', 'The value of your property less what you owe on it. Not all of it is available to borrow.'],
    ['Common uses', 'A deposit for another property, renovations or other approved purposes.'],
    ['The risk', 'Borrowing more increases repayments and the debt secured against your home.']]),
  a('what-is-an-investment-property-loan', 'investment-finance-guides', 'investment-property-loans', 'What Is an Investment Property Loan?', [
    ['Definition', 'A loan used to buy or refinance a property you rent out rather than live in.'],
    ['How it differs', 'Rates, deposit requirements and assessment of rental income can differ from owner-occupied lending.'],
    ['Plan for gaps', 'Keep a buffer for vacancies, repairs and rate changes.']]),
  a('home-loan-vs-commercial-loan', 'business-commercial-guides', 'commercial-loans', 'What Is the Difference Between a Home Loan and a Commercial Loan?', [
    ['Purpose', 'A home loan funds residential property to live in or invest in. A commercial loan funds business purposes such as office, industrial or retail property.'],
    ['Terms', 'Commercial loans often have shorter terms, larger deposits and rates set for the individual application.'],
    ['Assessment', 'The business, its cash flow and any tenancy are assessed, not only personal income.']]),
  a('information-for-a-business-loan-application', 'business-commercial-guides', 'business-loans', 'What Information May Be Required for a Business Loan Application?', [
    ['The business', 'ABN, structure, trading history and what the business does.'],
    ['Financials', 'Financial statements, tax returns, activity statements and bank statements.'],
    ['The request', 'Amount, purpose, preferred term and any security available.']]),
  a('before-applying-for-equipment-finance', 'vehicle-equipment-guides', 'vehicle-equipment-finance', 'What Should You Consider Before Applying for Equipment Finance?', [
    ['Useful life', 'Try to match the finance term to how long the equipment will earn for you.'],
    ['Ownership', 'Leases, rentals and chattel mortgages treat ownership and end-of-term options differently.'],
    ['Cash flow', 'Check that repayments and any residual amount are affordable in slower months.']]),
];
