// @ts-nocheck
/* eslint-disable */
// Logic script from the design board Quiz.dc.html.
import { DCLogic } from "../dc-runtime";

export class QuizLogic extends DCLogic {
constructor(props) { super(props); this.state = { a: [] }; }
renderVals() {
const Q = [
['What is your highest qualification?', ['University degree', 'Trade or vocational qualification', 'School education']],
['Which field do you work in?', ['Healthcare', 'Technology or engineering', 'Trades or construction', 'Hospitality, farming or factory work']],
['How much work experience do you have in that field?', ['Less than 2 years', '2 years or more']],
['Which languages do you speak?', ['English only', 'English and some German', 'English and French']],
['Where would you most like to work?', ['Europe', 'UK, Ireland, Canada, Australia or New Zealand', 'Gulf countries', 'Japan or Singapore', 'Anywhere']]
];
const a = this.state.a;
const step = a.length;
const done = step >= Q.length;
const set = (next) => this.setState({ a: next });
const R = {
UK: ['UK', 'United Kingdom', 'Skilled Worker', 'You have a degree, and new UK Skilled Worker jobs are mostly degree-level.', 'Job offer from a licensed sponsor, salary rules, English test', '/countries/uk'],
UKS: ['UK', 'United Kingdom', 'Seasonal Worker', 'You work in farming or similar; the UK runs a capped seasonal farm scheme.', 'Only up to 6 months, no route to settle, approved operators only', '/countries/uk'],
IE: ['IE', 'Ireland', 'General Employment Permit', 'Ireland allows many jobs that don\u2019t need a degree, including care and trades.', 'Job offer, salary rules for your job, labour market test', '/countries/ireland'],
IEC: ['IE', 'Ireland', 'Critical Skills permit', 'You have a degree in a field Ireland lists as in demand.', 'Your job is on the Critical Skills list, salary rules', '/countries/ireland'],
AU: ['AU', 'Australia', 'Skills in Demand', 'Your field appears on Australia\u2019s Core Skills list for many roles.', 'Job offer from a sponsor, skills assessment, income threshold, English test', '/countries/australia'],
DE: ['DE', 'Germany', 'EU Blue Card', 'You have a degree and some German, which opens many more German jobs.', 'Degree recognition, salary threshold, job offer', '/countries/germany'],
DEX: ['DE', 'Germany', 'Experience route', 'You have a vocational qualification and 2+ years experience.', 'Qualification recognised at home, salary rules, German often expected', '/countries/germany'],
CA: ['CA', 'Canada', 'Express Entry', 'You speak French, which Canada has prioritised in 2026.', 'Points score, language tests, education assessment', '/countries/canada'],
RO: ['RO', 'Romania', 'Work permit', 'Romania recruits many non-EU workers for jobs without a degree.', 'Job offer, quota, permit is for Romania only (guide coming soon)', '/countries'],
HR: ['HR', 'Croatia', 'Work permit', 'Croatia recruits non-EU workers in construction, tourism and services.', 'Job offer, permit is for Croatia only (guide coming soon)', '/countries'],
AE: ['AE', 'United Arab Emirates', 'Employer-sponsored work permit', 'The UAE hires from abroad in almost every sector, with or without a degree.', 'Job offer; the employer applies for your permit and visa (guide coming soon)', '/countries'],
QA: ['QA', 'Qatar', 'Employer-sponsored work visa', 'Qatar recruits from abroad for healthcare, hospitality and construction.', 'Job offer; healthcare jobs need a Qatar licence (guide coming soon)', '/countries'],
SA: ['SA', 'Saudi Arabia', 'Employer-sponsored work visa', 'Large projects in Saudi Arabia hire overseas workers at many skill levels.', 'Job offer; the employer applies for your visa (guide coming soon)', '/countries'],
JP: ['JP', 'Japan', 'Specified Skilled Worker', 'Japan\u2019s Specified Skilled Worker route covers set sectors without needing a degree.', 'Skills test and Japanese language test for your sector (guide coming soon)', '/countries'],
SG: ['SG', 'Singapore', 'Employment Pass / S Pass', 'Singapore hires degree-level and skilled staff on passes linked to salary.', 'Salary rules; Work Permits only for some nationalities (guide coming soon)', '/countries'],
NZ: ['NZ', 'New Zealand', 'Accredited Employer Work Visa', 'Accredited New Zealand employers can hire from overseas for full-time jobs.', 'Job offer from an accredited employer; some adverts accept only people already in NZ (guide coming soon)', '/countries'],
DK: ['DK', 'Denmark', 'Positive List / Pay Limit', 'You have a degree, and Denmark lists many skilled roles as in demand.', 'Job on the Positive List or pay above the limit (guide coming soon)', '/countries'],
MT: ['MT', 'Malta', 'Single Permit', 'Malta is English-speaking and hires from abroad for care, hospitality and construction.', 'Job offer; the employer applies for your single permit (guide coming soon)', '/countries'],
FI: ['FI', 'Finland', 'Permit for an employed person', 'Finland recruits in care, cleaning, construction and tech.', 'Job offer; Finnish helps outside tech jobs (guide coming soon)', '/countries']
};
let keys = [];
if (done) {
const edu = a[0], field = a[1], exp = a[2], lang = a[3], reg = a[4];
if (lang === 2 && (reg === 1 || reg === 4)) keys.push('CA');
if (reg === 2) { keys.push(field === 0 ? 'QA' : 'AE'); keys.push(field === 0 ? 'AE' : 'SA'); keys.push(field === 0 ? 'SA' : 'QA'); }
else if (reg === 3) { if (edu === 0) { keys.push('SG'); keys.push('JP'); } else { keys.push('JP'); keys.push('SG'); } }
else if (reg === 0) {
if (edu === 0) { keys.push(lang === 1 ? 'DE' : 'IEC'); keys.push('DK'); keys.push('MT'); }
else if (edu === 1) { if (exp === 1) keys.push('DEX'); keys.push('IE'); keys.push('MT'); keys.push('FI'); }
else { keys.push('RO'); keys.push('HR'); keys.push('MT'); }
}
else if (reg === 1) {
if (edu === 0) { keys.push(field === 0 ? 'IEC' : 'UK'); keys.push('AU'); keys.push('NZ'); }
else if (edu === 1) { keys.push('IE'); keys.push('AU'); keys.push('NZ'); }
else { keys.push('IE'); keys.push(field === 3 ? 'UKS' : 'NZ'); }
}
else {
if (edu === 0) { keys.push(field === 0 ? 'IEC' : 'UK'); keys.push(lang === 1 ? 'DE' : 'AU'); }
else if (edu === 1) { if (exp === 1) keys.push('DEX'); keys.push('IE'); }
else { keys.push('IE'); keys.push(field === 3 ? 'UKS' : 'RO'); }
keys.push('AE');
}
keys = keys.filter((k, i) => keys.indexOf(k) === i).slice(0, 3);
}
return {
asking: !done, done: done,
num: step + 1,
question: done ? '' : Q[step][0],
canBack: step > 0 && !done,
back: () => set(a.slice(0, -1)),
restart: () => set([]),
dots: Q.map((q, i) => ({ on: i <= step, off: i > step })),
opts: done ? [] : Q[step][1].map((label, i) => ({ label: label, pick: () => set(a.concat([i])) })),
summary: done ? a.map((v, i) => Q[i][1][v]).join(' · ') : '',
results: keys.map(k => ({ code: R[k][0], name: R[k][1], route: R[k][2], why: R[k][3], check: R[k][4], href: R[k][5] }))
};
}
}
