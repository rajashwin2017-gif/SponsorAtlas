// Blog articles. Order of BLOG_POSTS matches the post cards in the Blog board.

export type Block =
  | { h: string }
  | { p: string }
  | { note: string }
  | { ul: string[] }
  | { ol: string[] }
  | { cta: true };

export type Article = {
  slug: string;
  cat: "SPONSORSHIP BASICS" | "AVOIDING SCAMS" | "JOB SEARCH TIPS";
  title: string;
  date: string;
  mins: number;
  tileBig: string;
  tileText: string;
  intro: string;
  body: Block[];
};

export const FEATURED_SLUG = "how-to-spot-a-fake-uk-sponsorship-job-offer";

export const BLOG_POSTS: Article[] = [
  {
    slug: "sponsor-licence-or-sponsored-job",
    cat: "SPONSORSHIP BASICS",
    title: "Sponsor licence or sponsored job? Why the difference matters",
    date: "13 Nov 2026",
    mins: 5,
    tileBig: "1 ≠ 1",
    tileText: "a licence is not a sponsored job",
    intro:
      "An employer on the Home Office register can sponsor workers. That doesn't mean every job they advertise comes with sponsorship. Knowing the difference saves you from applying to roles that were never open to you.",
    body: [
      { h: "What a sponsor licence means" },
      {
        p: "A sponsor licence lets a UK employer assign Certificates of Sponsorship to overseas workers. The Home Office publishes every licensed organisation on the Register of Licensed Sponsors, with its town, licence type, rating and visa routes.",
      },
      { h: "Why a licence isn't enough" },
      {
        ul: [
          "The employer decides which roles they will sponsor. Many sponsor only a few hard-to-fill jobs.",
          "The job itself must be eligible: the right occupation code (SOC code) and skill level for the route.",
          "The salary must meet both the general threshold and the going rate for that occupation, unless an exception applies.",
          "Some employers only sponsor people who are already in the UK and switching employer.",
        ],
      },
      {
        note: "On The Sponsor Finder, every job shows one sponsorship label based on the advert's own wording – so you can see whether sponsorship is stated, restricted or not mentioned.",
      },
      { h: "How to check before you apply" },
      {
        ol: [
          "Look for clear wording in the advert, such as \"we can sponsor a Skilled Worker visa\".",
          "Check the employer on the sponsor register, and that the licence covers the route you need.",
          "Check the occupation code and salary rules for the role on GOV.UK.",
          "If the advert doesn't say, ask the employer directly before you spend time on an application.",
        ],
      },
      { cta: true },
    ],
  },
  {
    slug: "what-is-a-certificate-of-sponsorship",
    cat: "SPONSORSHIP BASICS",
    title: "What is a Certificate of Sponsorship?",
    date: "13 Nov 2026",
    mins: 6,
    tileBig: "CoS",
    tileText: "an electronic record, not a paper certificate",
    intro:
      "A Certificate of Sponsorship (CoS) is the record your sponsor creates when it offers you a sponsored job. You need its reference number to apply for a Skilled Worker visa – but a PDF or screenshot on its own proves very little.",
    body: [
      { h: "What a CoS is" },
      {
        ul: [
          "An electronic record in the Home Office's sponsor system, with a unique reference number.",
          "It holds details of the job, the occupation code, the salary, the start date and you.",
          "Only a licensed sponsor can assign one, from its own sponsor account.",
          "You quote the reference number in your visa application. It isn't a visa and doesn't guarantee one.",
        ],
      },
      { h: "Who pays for it" },
      {
        p: "The sponsor pays the fee for assigning a CoS and, in most cases, the Immigration Skills Charge. Sponsors are not allowed to pass these costs on to you. If someone asks you to pay a \"CoS fee\", treat it as a serious warning sign.",
      },
      { h: "Why a document alone can't prove a CoS is genuine" },
      {
        p: "There is no public database where you can type in a CoS number and check it. Fake CoS documents are easy to make. The safest check is to contact the employer yourself, using details from its official website, and ask it to confirm the assignment from its own records.",
      },
      {
        note: "Compare the CoS with your offer letter and the advert: employer name, job title, salary, hours, start date and work address should all match.",
      },
      { cta: true },
    ],
  },
  {
    slug: "can-a-recruiter-ask-you-to-pay",
    cat: "AVOIDING SCAMS",
    title: "Can a recruiter ask you to pay for a UK job?",
    date: "13 Nov 2026",
    mins: 7,
    tileBig: "£0",
    tileText: "what you should pay a recruiter to find you a job",
    intro:
      "Some costs of moving to the UK for work are normal. Paying a recruiter or employer to get the job, or to receive a Certificate of Sponsorship, is not. Here's how to tell the difference.",
    body: [
      { h: "Costs that are normally yours" },
      {
        ul: [
          "Your own visa application fee, paid to the Home Office.",
          "The Immigration Health Surcharge, if it applies to you.",
          "An approved English language test, if you need one.",
          "A tuberculosis test, if you're applying from a listed country.",
          "Your travel – unless your employer offers to cover it.",
        ],
      },
      {
        note: "Official fees are paid on GOV.UK or to an approved test provider – never into a recruiter's or individual's personal account.",
      },
      { h: "Payment requests that should make you stop" },
      {
        ul: [
          "A \"CoS fee\", \"sponsorship fee\" or \"licence fee\". Sponsors must not pass these costs on to workers.",
          "A fee for finding you the job. UK employment agencies generally can't charge work-seekers for finding them work.",
          "A refundable \"deposit\" or \"processing fee\" before an interview or offer.",
          "Payment to a personal bank account, mobile wallet, UPI ID or cryptocurrency.",
        ],
      },
      { h: "What to do" },
      {
        ol: [
          "Don't pay while you check. A genuine employer won't withdraw an offer because you asked questions.",
          "Contact the employer directly, using details from its official website.",
          "Report the request – to us, and to Action Fraud in the UK or cybercrime.gov.in in India.",
        ],
      },
      { cta: true },
    ],
  },
  {
    slug: "finding-care-jobs-with-visa-sponsorship",
    cat: "JOB SEARCH TIPS",
    title: "How to find care jobs with visa sponsorship",
    date: "13 Nov 2026",
    mins: 5,
    tileBig: "Care",
    tileText: "where sponsored care jobs still exist",
    intro:
      "The rules for care jobs have changed a lot. In the UK, the care worker route closed to new overseas applicants on 22 July 2025. Here's where sponsored care roles still exist, and what to check before you apply.",
    body: [
      { h: "The UK: what changed" },
      {
        ul: [
          "New applications from outside the UK for care worker and senior care worker jobs are no longer accepted.",
          "People already in the UK on a care visa may be able to switch sponsor for a limited period – check the current GOV.UK guidance.",
          "Registered nurses are a separate occupation and can still be sponsored if the job and salary meet the rules.",
        ],
      },
      { h: "Other countries to look at" },
      {
        ul: [
          "Ireland – healthcare assistant and home carer roles can qualify for a General Employment Permit.",
          "Australia – some aged-care and disability-support employers recruit under labour agreements.",
          "Canada – some care roles are advertised with an LMIA, though caregiver PR pilots are paused.",
        ],
      },
      {
        note: "Use the Countries page and the jobs-without-a-degree guide to compare routes, requirements and recent rule changes.",
      },
      { h: "Questions to ask before you apply" },
      {
        ol: [
          "Does the employer say clearly that it will sponsor or support a work permit for this role?",
          "Which visa route and occupation code will it use?",
          "What are the salary, hours and shift pattern – in writing?",
          "Is anyone asking you to pay? If so, stop and check.",
        ],
      },
      { cta: true },
    ],
  },
  {
    slug: "soc-codes-explained",
    cat: "SPONSORSHIP BASICS",
    title: "SOC codes explained in plain English",
    date: "13 Nov 2026",
    mins: 4,
    tileBig: "2134",
    tileText: "what the four digits on your job mean",
    intro:
      "Every sponsored UK job is matched to a four-digit occupation code from the Standard Occupational Classification (SOC). The code decides whether the job can be sponsored and the minimum salary that applies.",
    body: [
      { h: "What the code does" },
      {
        ul: [
          "It describes the type of work, such as 2134 for programmers and software development professionals.",
          "It sets the skill level, which decides whether the job is eligible for the Skilled Worker route.",
          "It sets the going rate – the minimum salary for that occupation – alongside the general threshold.",
          "Some codes appear on the Immigration Salary List or Temporary Shortage List, which can change the rules.",
        ],
      },
      { h: "Who chooses the code" },
      {
        p: "Your employer chooses the code that best matches the duties of the job and puts it on your Certificate of Sponsorship. It must match what you'll really do – not just the job title. Choosing the wrong code to get round the rules can lead to a refused visa.",
      },
      {
        note: "You can look up any code, its going rate and whether it's on the Immigration Salary List on our UK SOC codes page.",
      },
      { cta: true },
    ],
  },
  {
    slug: "reading-a-uk-job-advert",
    cat: "JOB SEARCH TIPS",
    title: "Reading a UK job advert: salary, hours and sponsorship",
    date: "13 Nov 2026",
    mins: 4,
    tileBig: "4",
    tileText: "things to check in every advert",
    intro:
      "A few minutes spent reading an advert carefully can save you weeks on an application that was never going to work. These are the details that matter most for a sponsored job.",
    body: [
      { h: "1. Sponsorship wording" },
      {
        p: "Look for clear words such as \"we can sponsor a Skilled Worker visa\". Phrases like \"must have the right to work in the UK\" usually mean the employer won't sponsor.",
      },
      { h: "2. Salary" },
      {
        p: "Check whether the salary is annual, hourly or pro-rata, and whether it meets the threshold and going rate for the occupation. A pay range that dips below the threshold is a reason to ask which point you'd be offered.",
      },
      { h: "3. Hours and contract" },
      {
        ul: [
          "Sponsored jobs are normally permanent or long fixed-term and at least 30 hours a week.",
          "Zero-hours contracts can't normally be sponsored.",
          "Check the work location – sponsorship is tied to where you actually work.",
        ],
      },
      { h: "4. Closing date and source" },
      {
        p: "Apply on the employer's own website or an official portal. Check the closing date and that the advert is still live. Every job on The Sponsor Finder shows its source and when we last checked it.",
      },
      { cta: true },
    ],
  },
];

export function getArticle(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
