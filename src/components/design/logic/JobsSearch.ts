// @ts-nocheck
/* eslint-disable */
// Logic script from the design board JobsSearch.dc.html.
import { DCLogic } from "../dc-runtime";
import { CURATED_JOBS } from "@/lib/jobs/curated";

export class JobsSearchLogic extends DCLogic {
constructor(props) { super(props); this.state = { cat: '', cc: '', who: '', q: '', city: '' }; }
componentDidMount() {
let f = null;
try { const q = new URLSearchParams(window.location.search); if (q.get('cat') || q.get('country') || q.get('who') || q.get('q') || q.get('city')) f = { cat: q.get('cat') || '', cc: q.get('country') || '', who: q.get('who') || '', q: q.get('q') || '', city: q.get('city') || '' }; } catch (e) {}
if (!f) { try { const v = window.localStorage.getItem('tsf-jobs-filter'); if (v) f = JSON.parse(v); window.localStorage.removeItem('tsf-jobs-filter'); } catch (e) {} }
if (f) this.setState({ cat: f.cat || '', cc: f.cc || '', who: f.who || '', q: f.q || '', city: f.city || '' });
}
renderVals() {
const TODAY = new Date().toISOString().slice(0, 10);
const LIVE = this.props.jobs || CURATED_JOBS;
const VISIBLE = LIVE.filter(x => !x[9] || x[9] >= TODAY);
const EXTRA = { 'Monzo': ['Accepted – relocation help and visa sponsorship stated', '“We can sponsor visas” · “We can help you relocate to the UK”'], 'N26': ['Accepted – visa support stated', '“A relocation package with visa support for those who need it”'], 'Anthropic': ['Accepted for some roles – not every candidate can be sponsored', '“We do sponsor visas! However, we aren’t able to successfully sponsor visas for every role and every candidate.”'], 'Emirates': ['Not stated by nationality – international recruitment open days', 'Not captured word for word yet – summary above'], 'Bolt': ['Accepted for Tallinn (relocation support stated)', '“Relocation support” for candidates moving to Tallinn (careers page: relocation team handles visas, permits and fees)'], 'BarBurrito Mexican Grill': ['Accepted – with or without a Canadian work permit', '“LMIA requested” · applicants with or without a valid Canadian work permit'], 'Sai Avenue Limited': ['Restricted – see “Who can apply”', '“Visa sponsorship is available for candidates who held a Skilled Worker visa in a hospitality role before 22 July 2025”'], 'Fairlawns Private Residential': ['Restricted – must already be based in Northern Ireland', '“Sponsorship available” (job title) · “You must be based in Northern Ireland to apply”'], 'Aston University': ['Accepted – eligibility checked at shortlisting', '“This role may meet the requirements for Skilled Worker visa sponsorship”'], 'University of Derby': ['Accepted – must meet UKVI rules', '“This role is eligible for sponsorship by the University”'] };
const extraOf = (x) => (x[15] && x[15].overseas ? [x[15].overseas, x[15].wording || 'Not captured'] : null) || EXTRA[x[2]] || (x[7].indexOf('Teaching Vacancies') === 0 ? ['Accepted – sponsorship stated', '“Skilled Worker visas can be sponsored”'] : ['Not stated', 'Not captured']);
const SWITCH = { 'Sai Avenue Limited': 'Only Skilled Worker visa holders who were in a hospitality role before 22 July 2025 (changing employer). Not open to Graduate visa holders.', 'Fairlawns Private Residential': 'Only people already living in Northern Ireland. Ask the employer which visas it can sponsor before you apply.' };
const switchOf = (x) => x[15] && x[15].inUK ? x[15].inUK : x[0] !== 'UK' ? '' : (SWITCH[x[2]] || 'Skilled Worker holders changing employer and Graduate visa holders switching can usually apply from inside the UK – you must meet the Skilled Worker rules for this job.');
const mapLive = (x) => ({ inUK: switchOf(x), hasInUK: switchOf(x) !== '', overseas: extraOf(x)[0], wording: extraOf(x)[1], published: x[14] || ({ 'Estates Lead': '10 Nov 2026', 'Teacher of Drama (possible Head of Year 12)': '9 Nov 2026', 'Teacher of Spanish (possible Head of Year)': '9 Nov 2026', 'Teacher of PE (possible Head of Year)': '6 Nov 2026', 'Commis Chef': '20 Oct 2026' })[x[1]] || 'Not recorded at import', reviewed: (x[15] && x[15].reviewed) || ((x[7].indexOf('Teaching Vacancies') === 0 || x[7].indexOf('Greenhouse') !== -1 || x[7].indexOf('Find a job') === 0) ? '10 Nov 2026' : '9 Nov 2026'), rtw: x[10] === 'x', cc: x[0], title: x[1], emp: x[2], place: x[3], route: x[4], pay: x[5], req: x[6], src: x[7], closes: x[8], stated: x[10] === 's', restricted: x[10] === 'r', unconf: x[10] === 'u', noteHead: x[11], note: x[12], url: x[13], hasUrl: x[13] !== '', noUrl: x[13] === '', checked: (x[15] && x[15].checked) || '9 Nov 2026' });

const names = [['AU','Australia'],['BH','Bahrain'],['CA','Canada'],['HR','Croatia'],['CZ','Czechia'],['DK','Denmark'],['EE','Estonia'],['FI','Finland'],['DE','Germany'],['IE','Ireland'],['JP','Japan'],['KW','Kuwait'],['MT','Malta'],['NZ','New Zealand'],['OM','Oman'],['PL','Poland'],['QA','Qatar'],['RO','Romania'],['SA','Saudi Arabia'],['SG','Singapore'],['SK','Slovakia'],['SI','Slovenia'],['AE','United Arab Emirates'],['UK','United Kingdom']];
const CATNAME = {teaching: 'Teaching and education', it: 'IT and technology', office: 'Office and administration', nurse: 'Healthcare and therapy', carer: 'Care work', chef: 'Chefs and kitchen', hotel: 'Hospitality and hotels', housekeeping: 'Housekeeping and cleaning', farming: 'Farming and seasonal work', construction: 'Construction', trades: 'Welding and fabrication', maintenance: 'Mechanics and maintenance', factory: 'Factory and production', warehouse: 'Warehouse and logistics', driver: 'Driving and delivery'};
const CATMAP = { 'Monzo': 'it', 'N26': 'it', 'Anthropic': 'it', 'Sancta Familia Catholic Academy Trust': 'office', 'Emirates': 'hotel', 'Bolt': 'it', 'Oaklands School': 'nurse', 'BarBurrito Mexican Grill': 'chef', 'Sai Avenue Limited': 'chef' };
const TITLECAT = { 'Business Development Manager': 'office', 'Restaurant Manager': 'hotel', 'Care Assistant': 'carer', 'Associate Dean – Apprenticeships and Skills': 'teaching', 'Deputy Director, Institute of Education and Skills': 'teaching', 'Business Audit Manager': 'office', 'Business Recruiter': 'office', 'Customer Success Manager': 'office', 'APAC Recruiting Coordinator': 'office' };
const catOf = (x) => (x[15] && x[15].cat) || TITLECAT[x[1]] || CATMAP[x[2]] || (x[7].indexOf('Teaching Vacancies') === 0 ? 'teaching' : 'other');
const cat = this.state.cat, who = this.state.who;
const kw = (this.state.q || '').trim().toLowerCase(), city = (this.state.city || '').trim().toLowerCase();
const byName = {}; names.forEach(n => { byName[n[1].toLowerCase()] = n[0]; });
const cc = this.state.cc && this.state.cc.length > 2 ? (byName[this.state.cc.toLowerCase()] || '') : this.state.cc;
const textOk = (x) => !kw || [x[1], x[2], x[3], x[6]].join(' ').toLowerCase().indexOf(kw) !== -1;
const cityOk = (x) => !city || String(x[3]).toLowerCase().indexOf(city) !== -1;
const whoOk = (x) => !who || (who === 'inuk' ? x[0] === 'UK' : x[10] === 's' && (EXTRA[x[2]] || ['']) [0].indexOf('Restricted') !== 0);
const CCNAME = {}; names.forEach(n => { CCNAME[n[0]] = n[1]; });
const SHOWN = VISIBLE.filter(x => whoOk(x) && textOk(x) && cityOk(x) && (!cat || catOf(x) === cat) && (!cc || x[0] === cc));
const WHONAME = { inuk: 'Already in the UK (switching visa)', abroad: 'Applying from abroad' };
const filterLabel = [kw ? '\u201c' + this.state.q.trim() + '\u201d' : '', who ? WHONAME[who] : '', cat ? (CATNAME[cat] || cat) : '', cc ? (CCNAME[cc] || cc) : '', city ? this.state.city.trim() : ''].filter(Boolean).join(' · ');
const SECTORS = ['teaching','it','office','nurse','carer','chef','hotel','housekeeping','farming','construction','trades','maintenance','factory','warehouse','driver'].map(k => ({ k: k, name: CATNAME[k], n: VISIBLE.filter(x => catOf(x) === k).length })).sort((a, b) => b.n - a.n);
const c = names.map(n => [n[1], String(VISIBLE.filter(x => x[0] === n[0]).length)]);
return {
sectors: SECTORS.map(s => ({ name: s.name, n: String(s.n), on: cat === s.k, off: cat !== s.k, pick: () => this.setState({ cat: cat === s.k ? '' : s.k }) })),
ctry: c.map(x => ({ name: x[0], n: x[1], on: true })),
jobs: SHOWN.map(mapLive),
count: String(SHOWN.length),
heading: filterLabel ? SHOWN.length + (SHOWN.length === 1 ? ' job' : ' jobs') + ' · ' + filterLabel : VISIBLE.length + ' jobs abroad',
filtered: !!filterLabel, unfiltered: !filterLabel, filterLabel: filterLabel,
empty: SHOWN.length === 0,
clear: () => this.setState({ cat: '', cc: '', who: '', q: '', city: '' }),
qVal: this.state.q, cityVal: this.state.city, ccName: cc ? (CCNAME[cc] || 'All countries') : 'All countries',
submitSearch: (e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); const c = String(fd.get('country') || ''); this.setState({ q: String(fd.get('q') || ''), city: String(fd.get('city') || ''), cc: c === 'All countries' ? '' : (byName[c.toLowerCase()] || '') }); },
whoAll: who === '', whoAbroad: who === 'abroad', whoUK: who === 'inuk', whoAllOff: who !== '', whoAbroadOff: who !== 'abroad', whoUKOff: who !== 'inuk',
pickAll: () => this.setState({ who: '' }), pickAbroad: () => this.setState({ who: 'abroad' }), pickUK: () => this.setState({ who: 'inuk', cc: '' })
};
}
}
