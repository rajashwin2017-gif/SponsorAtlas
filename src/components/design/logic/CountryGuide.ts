// @ts-nocheck
/* eslint-disable */
// Logic script from the design board CountryGuide.dc.html.
import { DCLogic } from "../dc-runtime";

export class CountryGuideLogic extends DCLogic {
renderVals() {
const st = (a) => a.map((x, i) => ({ n: '0' + (i + 1), t: x[0], d: x[1] }));
const rt = (a) => a.map(x => ({ name: x[0], who: x[1], rules: x[2], src: x[3], url: x[4] }));
const G = {
UK: { name: 'the UK', intro: 'Hiring mainly degree-level professionals, with a limited route for some technical roles and seasonal farm work.', nroutes: '3', nodeg: 'Limited',
routes: rt([
['Skilled Worker', 'Degree-level jobs (RQF 6+) with a licensed sponsor', 'Salary must meet the general threshold or the job’s going rate, whichever applies; some applicants qualify for lower rates.', 'GOV.UK – Skilled Worker visa', 'https://www.gov.uk/skilled-worker-visa'],
['Skilled Worker – Temporary Shortage List', 'Listed technical and trade roles (RQF 3–5)', 'Only listed occupations; no new dependants; the interim list is expected to end on 31 Dec 2026.', 'GOV.UK – Skilled Worker visa', 'https://www.gov.uk/skilled-worker-visa'],
['Seasonal Worker', 'Fruit, vegetable and poultry work, up to 6 months', '42,900 places in 2026, recruited through approved scheme operators; no route to settle.', 'GOV.UK – Seasonal Worker visa', 'https://www.gov.uk/seasonal-worker-visa']
]), hasNote: true, note: 'Care worker and senior care worker roles have been closed to new overseas applicants since 22 July 2025.',
steps: st([['Find a licensed sponsor', 'The employer must hold a sponsor licence.'], ['Get a job offer', 'In an eligible occupation at the right salary.'], ['Receive your CoS', 'The employer assigns a Certificate of Sponsorship.'], ['Apply for your visa', 'Online, with an English language test if required.']]),
scam: 'Sponsors are restricted from passing sponsorship costs to workers. Be very wary of anyone selling a Certificate of Sponsorship.' },
IE: { name: 'Ireland', intro: 'English-speaking, in the EU, and one of the most open of our countries to jobs that don’t need a degree.', nroutes: '3 permit types', nodeg: 'Many jobs eligible',
routes: rt([
['Critical Skills Employment Permit', 'Jobs on the Critical Skills list, e.g. nurses, engineers, IT', 'Minimum salary set for this permit (e.g. €40,904 with a relevant degree from 1 Mar 2026); no labour market test.', 'Department of Enterprise', 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/'],
['General Employment Permit', 'Most jobs not on the Ineligible Occupations List', 'Minimum salary depends on the job (e.g. €36,605 for most roles; €32,691 for some care and agri-food roles from 1 Mar 2026); labour market test usually needed.', 'Department of Enterprise', 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/'],
['Seasonal Employment Permit (pilot)', 'Horticulture work for a few months', 'Small pilot: 33 permits in 2025; a second pilot is planned for 2027.', 'Department of Enterprise', 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/']
]), hasNote: false, note: '',
steps: st([['Get a job offer', 'From an Irish employer, for an eligible job.'], ['Employer applies for your permit', 'Usually after advertising in Ireland and the EU first.'], ['Apply for your visa', 'If your nationality needs one.'], ['Arrive and register', 'Register your immigration permission after you arrive.']]),
scam: 'The employer applies for the permit. Be very careful with anyone selling a "guaranteed" Irish job.' },
CA: { name: 'Canada', intro: 'Skilled routes to permanent residence, plus employer-backed work permits outside high-unemployment areas.', nroutes: '3', nodeg: 'Some',
routes: rt([
['Work permit with an LMIA', 'Employer-backed jobs, high-wage or low-wage', 'Low-wage applications are not processed in areas with 6%+ unemployment; the list updates every quarter.', 'Government of Canada – Temporary Foreign Worker Program', 'https://www.canada.ca/en/employment-social-development/services/foreign-workers.html'],
['Express Entry', 'Skilled workers seeking permanent residence', 'Points-based; 2026 category draws mostly invited French speakers, healthcare and trades workers.', 'IRCC – Express Entry', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html'],
['Provincial Nominee Programs', 'Workers a province wants to keep or attract', 'Each province sets its own streams and criteria.', 'IRCC – Provincial Nominee Program', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html']
]), hasNote: true, note: 'The Home Care Worker PR pilots are not accepting new applications until 30 March 2030.',
steps: st([['Check your route', 'Work permit, Express Entry or a provincial stream.'], ['Get a job offer', 'Often needed, and sometimes an LMIA from the employer.'], ['Apply to IRCC', 'For a work permit or permanent residence.'], ['Arrive and start work', 'Under your permit conditions.']]),
scam: 'Employers and recruiters cannot charge you recruitment fees for a Canadian job. Report anyone who asks.' },
AU: { name: 'Australia', intro: 'Skilled and trade jobs with sponsoring employers, many with a path to permanent residence.', nroutes: '3 streams', nodeg: 'Limited',
routes: rt([
['Skills in Demand – Core Skills', 'Jobs on the Core Skills Occupation List', 'Income threshold applies (A$79,423 for nominations from 1 Jul 2026) or the market rate if higher.', 'Home Affairs – Skills in Demand visa', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-482'],
['Skills in Demand – Specialist Skills', 'High earners in most occupations', 'Higher income threshold (A$146,576 from 1 Jul 2026); no occupation list.', 'Home Affairs – Skills in Demand visa', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-482'],
['Labour Agreement', 'Lower-paid critical roles such as aged care', 'Only through an employer or industry labour agreement.', 'Home Affairs – Skills in Demand visa', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-482']
]), hasNote: true, note: 'The PALM seasonal scheme is limited to Pacific Island countries and Timor-Leste.',
steps: st([['Get a job offer', 'From an approved sponsoring employer.'], ['Skills assessment', 'Needed for some occupations.'], ['Employer nominates you', 'Then you apply for the visa.'], ['Arrive and work', 'With a possible path to permanent residence later.']]),
scam: 'It is illegal to ask for or receive payment in return for sponsorship in Australia.' },
DE: { name: 'Germany', intro: 'Strong demand for nurses, engineers, IT and trades. German language opens many more jobs.', nroutes: '4', nodeg: 'Limited',
routes: rt([
['EU Blue Card', 'Graduates with a recognised degree', 'Salary threshold for 2026: €50,700, or €45,934.20 for shortage roles and new graduates.', 'Make it in Germany', 'https://www.make-it-in-germany.com/en/'],
['Skilled worker – experience route', 'Non-regulated jobs with a home qualification', 'Vocational or academic qualification recognised at home, plus 2+ years experience; salary rules apply.', 'Make it in Germany', 'https://www.make-it-in-germany.com/en/'],
['Opportunity Card', 'Job seekers without an offer', 'Points-based; up to 12 months to look for work, with proof of funds.', 'Make it in Germany', 'https://www.make-it-in-germany.com/en/'],
['Recognition partnership', 'Regulated jobs such as nursing', 'Work while your qualification is recognised; German A2 needed.', 'Make it in Germany', 'https://www.make-it-in-germany.com/en/']
]), hasNote: false, note: '',
steps: st([['Check recognition', 'Is your qualification recognised, or does your job need it?'], ['Get a job offer', 'Or enter on the Opportunity Card to look.'], ['Apply for a visa', 'At the German embassy in your country.'], ['Register in Germany', 'Then collect your residence permit.']]),
scam: 'German work visas are issued by German authorities. Be careful with agents promising a guaranteed job or visa.' }
};
const k = this.props.country ?? 'IE';
const IMG = { UK: ['/d/6271116f58c1bb38536e748cd29aadd5.jpg', '75% center'], IE: ['/d/9f567b1dbe16ccdb606c151386d555fb.jpg', '60% center'] };
const im = IMG[k];
const JOBS = (this.props.jobCountries || ['UK']);
return { jobsLabel: JOBS.indexOf(k) !== -1 ? 'See jobs in ' + (G[k] || G.IE).name : 'No current jobs here · see all jobs', g: G[k] || G.IE, hasImg: !!im, img: im ? im[0] : '', imgPos: im ? im[1] : 'center' };
}
}
