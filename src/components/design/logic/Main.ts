// @ts-nocheck
/* eslint-disable */
// Logic script from the design board Main.dc.html.
import { DCLogic } from "../dc-runtime";
import { CURATED_JOBS } from "@/lib/jobs/curated";

export class MainLogic extends DCLogic {
constructor(props) {
super(props);
this.state = { period: 'monthly', cur: 'USD', demoPaused: false };
this.onCur = (e) => this.setState({ cur: e.detail });
}
componentDidMount() {
try { const v = window.localStorage.getItem('tsf-currency'); if (v === 'USD' || v === 'GBP' || v === 'INR') this.setState({ cur: v }); } catch (e) {}
try { window.addEventListener('tsf-currency', this.onCur); } catch (e) {}
}
componentWillUnmount() { try { window.removeEventListener('tsf-currency', this.onCur); } catch (e) {} }
renderVals() {
const monthly = this.state.period === 'monthly';
const g = this.state.cur;
const GBP = this.props.gbp || { pm: 9.99, xm: 14.99, pp: 24.99, xp: 39.99 };
const FX = this.props.fx || { GBP: 1, USD: 1.338, INR: 129.1 };
const money = (gbp, c) => { const v = gbp * FX[c]; return c === 'GBP' ? '£' + v.toFixed(2) : c === 'USD' ? 'US$' + v.toFixed(2) : '₹' + Math.round(v).toLocaleString('en-IN'); };
const P = {}; ['GBP', 'USD', 'INR'].forEach(c => { P[c] = { pm: money(GBP.pm, c), xm: money(GBP.xm, c), pp: money(GBP.pp, c), xp: money(GBP.xp, c), m: money(GBP.pm, c), p: money(GBP.pp, c) }; });
const C = [
['UK', 'United Kingdom', 'Teaching and other skilled jobs with sponsorship stated', 'Limited', '/countries/uk', 'j'],
['CA', 'Canada', 'Skilled routes to PR; low-wage jobs in some cities', 'Some', '/countries/canada', 'j'],
['AE', 'United Arab Emirates', 'Employer-sponsored work permits', 'Yes', '/countries', 'j'],
['EE', 'Estonia', 'Tech jobs in Tallinn, often in English', 'Limited', '/countries', 'j'],
['IE', 'Ireland', 'Employment permits, including some non-degree jobs', 'Yes', '/countries/ireland', 'j'],
['AU', 'Australia', 'Skilled and trade jobs on the Core Skills list', 'Limited', '/countries/australia', 'j'],
['DE', 'Germany', 'EU Blue Card, experience route, Opportunity Card', 'Limited', '/countries/germany', 'j'],
['PL', 'Poland', 'Work permits, with stricter employer checks', 'Yes', '/countries', 's']
];
const TODAY = new Date().toISOString().slice(0, 10);
const LIVE = this.props.jobs || CURATED_JOBS;
const VISIBLE = LIVE.filter(x => !x[9] || x[9] >= TODAY);
const EXTRA = { 'Monzo': ['Accepted – relocation help and visa sponsorship stated', '“We can sponsor visas” · “We can help you relocate to the UK”'], 'N26': ['Accepted – visa support stated', '“A relocation package with visa support for those who need it”'], 'Anthropic': ['Accepted for some roles – not every candidate can be sponsored', '“We do sponsor visas! However, we aren’t able to successfully sponsor visas for every role and every candidate.”'], 'Emirates': ['Not stated by nationality – international recruitment open days', 'Not captured word for word yet – summary above'], 'Bolt': ['Accepted for Tallinn (relocation support stated)', '“Relocation support” for candidates moving to Tallinn (careers page: relocation team handles visas, permits and fees)'], 'BarBurrito Mexican Grill': ['Accepted – with or without a Canadian work permit', '“LMIA requested” · applicants with or without a valid Canadian work permit'], 'Sai Avenue Limited': ['Restricted – see “Who can apply”', '“Visa sponsorship is available for candidates who held a Skilled Worker visa in a hospitality role before 22 July 2025”'], 'Fairlawns Private Residential': ['Restricted – must already be based in Northern Ireland', '“Sponsorship available” (job title) · “You must be based in Northern Ireland to apply”'], 'Aston University': ['Accepted – eligibility checked at shortlisting', '“This role may meet the requirements for Skilled Worker visa sponsorship”'], 'University of Derby': ['Accepted – must meet UKVI rules', '“This role is eligible for sponsorship by the University”'] };
const extraOf = (x) => (x[15] && x[15].overseas ? [x[15].overseas, x[15].wording || 'Not captured'] : null) || EXTRA[x[2]] || (x[7].indexOf('Teaching Vacancies') === 0 ? ['Accepted – sponsorship stated', '“Skilled Worker visas can be sponsored”'] : ['Not stated', 'Not captured']);
const mapLive = (x) => ({ overseas: extraOf(x)[0], wording: extraOf(x)[1], published: x[14] || ({ 'Estates Lead': '10 Nov 2026', 'Teacher of Drama (possible Head of Year 12)': '9 Nov 2026', 'Teacher of Spanish (possible Head of Year)': '9 Nov 2026', 'Teacher of PE (possible Head of Year)': '6 Nov 2026', 'Commis Chef': '20 Oct 2026' })[x[1]] || 'Not recorded at import', reviewed: (x[15] && x[15].reviewed) || ((x[7].indexOf('Teaching Vacancies') === 0 || x[7].indexOf('Greenhouse') !== -1 || x[7].indexOf('Find a job') === 0) ? '10 Nov 2026' : '9 Nov 2026'), rtw: x[10] === 'x', cc: x[0], title: x[1], emp: x[2], place: x[3], route: x[4], pay: x[5], req: x[6], src: x[7], closes: x[8], stated: x[10] === 's', restricted: x[10] === 'r', unconf: x[10] === 'u', noteHead: x[11], note: x[12], url: x[13], hasUrl: x[13] !== '', noUrl: x[13] === '', checked: (x[15] && x[15].checked) || '9 Nov 2026' });

const CATMAP = { 'Monzo': 'it', 'N26': 'it', 'Anthropic': 'it', 'Sancta Familia Catholic Academy Trust': 'office', 'Emirates': 'hotel', 'Bolt': 'it', 'Oaklands School': 'nurse', 'BarBurrito Mexican Grill': 'chef', 'Sai Avenue Limited': 'chef' };
const TITLECAT = { 'Business Development Manager': 'office', 'Restaurant Manager': 'hotel', 'Care Assistant': 'carer', 'Associate Dean – Apprenticeships and Skills': 'teaching', 'Deputy Director, Institute of Education and Skills': 'teaching', 'Business Audit Manager': 'office', 'Business Recruiter': 'office', 'Customer Success Manager': 'office', 'APAC Recruiting Coordinator': 'office' };
const catOf = (x) => (x[15] && x[15].cat) || TITLECAT[x[1]] || CATMAP[x[2]] || (x[7].indexOf('Teaching Vacancies') === 0 ? 'teaching' : 'other');
const n = {}, has = {}; ['teaching','hotel','chef','it','nurse','office','carer','construction','warehouse','farming'].forEach(k => { const c = VISIBLE.filter(x => catOf(x) === k).length; has[k] = c > 0; n[k] = c + (c === 1 ? ' job' : ' jobs'); });
const saveFilter = (f) => { try { window.localStorage.setItem('tsf-jobs-filter', JSON.stringify(f)); } catch (e) {} };
const go = { all: () => saveFilter({}), inuk: () => saveFilter({ who: 'inuk' }) }; ['teaching','hotel','chef','it','nurse','office','carer','construction','warehouse','farming'].forEach(k => { go[k] = () => saveFilter({ cat: k }); });
return {
demoCls: this.state.demoPaused ? 'tsf-demo-paused' : '', demoBtn: this.state.demoPaused ? '▶ Play demo' : '❚❚ Pause demo', toggleDemo: () => this.setState({ demoPaused: !this.state.demoPaused }),
go: go, n: n, has: has,
latest: VISIBLE.slice(0, 3).map(mapLive),
countries: C.map(x => { const jc = this.props.jobCountries; const st = !jc ? x[5] : jc.indexOf(x[0]) !== -1 ? 'j' : x[4] !== '/countries' ? 'g' : 's'; return { code: x[0], name: x[1], line: x[2], nodeg: x[3], href: x[4], stJobs: st === 'j', stGuide: st === 'g', stSoon: st === 's' }; }),
monthly: monthly,
pass: !monthly,
pickMonthly: () => this.setState({ period: 'monthly' }),
pickPass: () => this.setState({ period: 'pass' }),
proPrice: monthly ? P[g].pm : P[g].pp,
plusPrice: monthly ? P[g].xm : P[g].xp,
curName: (g === 'USD' ? 'US dollars (US$)' : g === 'INR' ? 'Indian rupees (₹)' : 'pounds sterling (£)'),
unit: monthly ? '/ month' : 'for 3 months',
terms: monthly ? 'Renews monthly until you cancel. Cancel anytime.' : 'Paid once. 3 months of access with no automatic renewal.'
};
}
}
