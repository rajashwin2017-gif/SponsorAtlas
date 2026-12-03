// @ts-nocheck
/* eslint-disable */
// Logic script from the design board Countries.dc.html.
import { DCLogic } from "../dc-runtime";

export class CountriesLogic extends DCLogic {
constructor(props) { super(props); this.state = { region: '' }; }
renderVals() {
const d = [
['UK', 'United Kingdom', 'Hiring mainly degree-level professionals. Seasonal farm work is the main option without a degree.', 'Skilled Worker', '', 'Seasonal work only', 'Care route closed to new overseas applicants (Jul 2025)', '/countries/uk', 'GOV.UK', 'https://www.gov.uk/browse/visas-immigration/work-visas'],
['IE', 'Ireland', 'One of the most open to non-degree jobs, from healthcare assistants to trades.', 'Employment permits', '', 'Yes', 'Higher salary floors from 1 Mar 2026', '/countries/ireland', 'Department of Enterprise', 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/'],
['CA', 'Canada', 'Skilled routes to permanent residence, plus low-wage jobs outside high-unemployment areas.', 'LMIA work permit / Express Entry', '', 'Some', 'Caregiver PR pilots paused to 2030', '/countries/canada', 'Government of Canada', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada.html'],
['AU', 'Australia', 'Skilled and trade jobs on the Core Skills list, with a path to permanent residence.', 'Skills in Demand (482)', '', 'Limited', 'Income thresholds rose 1 Jul 2026', '/countries/australia', 'Home Affairs', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-482'],
['DE', 'Germany', 'Strong demand for nurses, engineers, IT and trades. German language helps a lot.', 'EU Blue Card / skilled worker', '', 'Limited', 'Blue Card thresholds rose 1 Jan 2026', '/countries/germany', 'Make it in Germany', 'https://www.make-it-in-germany.com/en/'],
['PL', 'Poland', 'Still hiring non-EU workers, but with far tighter checks on employers.', 'Work permit + visa', '', 'Yes', 'New permits halved (H1 2026)', '', 'Gov.pl', 'https://www.gov.pl/web/udsc-en'],
['RO', 'Romania', 'A major destination for workers from Nepal, Sri Lanka, India and Bangladesh.', 'Work permit (quota)', '', 'Yes', '2026 quota cut to 90,000', '', 'IGI Romania', 'https://igi.mai.gov.ro/en/'],
['HR', 'Croatia', 'High demand for non-EU workers in construction, tourism and services.', 'Work permit', '', 'Yes', 'Rule changes planned for 2026', '', 'gov.hr', 'https://gov.hr/en'],
['BH', 'Bahrain', 'Employer-sponsored work permits in construction, hospitality, retail and services.', 'Work permit (LMRA)', '', 'Yes', 'Not yet reviewed', '', 'LMRA Bahrain', 'https://www.lmra.gov.bh/'],
['CZ', 'Czechia', 'Hiring in manufacturing, logistics and construction. Permits are tied to a specific job.', 'Employee Card', '', 'Some', 'Not yet reviewed', '', 'Ministry of the Interior', 'https://www.mvcr.cz/mvcren/'],
['DK', 'Denmark', 'Skilled roles on the Positive List or paid above the pay limit. English is widely used at work.', 'Pay Limit / Positive List', '', 'Limited', 'Not yet reviewed', '', 'New to Denmark (SIRI)', 'https://www.nyidanmark.dk/en-GB'],
['EE', 'Estonia', 'Digital tech hub in Tallinn, also hiring in manufacturing and logistics. Many tech jobs use English.', 'Residence permit for employment', '', 'Limited', 'Not yet reviewed', '', 'Police and Border Guard Board', 'https://www.politsei.ee/en'],
['FI', 'Finland', 'Demand in care, construction, cleaning and tech. Finnish helps outside tech jobs.', 'Permit for an employed person', '', 'Some', 'Not yet reviewed', '', 'Migri', 'https://migri.fi/en/'],
['JP', 'Japan', 'Specified Skilled Worker route for set sectors, with skills and Japanese language tests.', 'Specified Skilled Worker', '', 'Some', 'Not yet reviewed', '', 'Immigration Services Agency', 'https://www.moj.go.jp/isa/'],
['KW', 'Kuwait', 'Employer-sponsored work permits. The employer applies on your behalf.', 'Work permit (PAM)', '', 'Yes', 'Not yet reviewed', '', 'Public Authority for Manpower', 'https://www.manpower.gov.kw/'],
['MT', 'Malta', 'English-speaking EU country hiring in care, hospitality and construction.', 'Single Permit', '', 'Yes', 'Not yet reviewed', '', 'Identità Malta', 'https://identita.gov.mt/'],
['NZ', 'New Zealand', 'Accredited employers can hire from overseas for full-time jobs.', 'Accredited Employer Work Visa', '', 'Some', 'Not yet reviewed', '', 'Immigration New Zealand', 'https://www.immigration.govt.nz/'],
['OM', 'Oman', 'Employer-sponsored work visas. Some jobs are reserved for Omani nationals.', 'Work visa (employer)', '', 'Yes', 'Not yet reviewed', '', 'Ministry of Labour', 'https://www.mol.gov.om/'],
['QA', 'Qatar', 'Large employers in healthcare, hospitality and construction recruit from abroad.', 'Work visa (employer)', '', 'Yes', 'Not yet reviewed', '', 'Ministry of Labour', 'https://www.mol.gov.qa/'],
['SA', 'Saudi Arabia', 'Large-scale hiring for construction, hospitality and healthcare projects.', 'Work visa (employer)', '', 'Yes', 'Not yet reviewed', '', 'Ministry of Human Resources', 'https://www.hrsd.gov.sa/en'],
['SG', 'Singapore', 'Passes depend on salary and job. Work Permits are only open to some nationalities.', 'Employment Pass / S Pass', '', 'Some', 'Not yet reviewed', '', 'Ministry of Manpower', 'https://www.mom.gov.sg/passes-and-permits'],
['SK', 'Slovakia', 'Hiring in manufacturing and automotive. Permits are tied to a job.', 'Residence for employment', '', 'Some', 'Not yet reviewed', '', 'Ministry of the Interior', 'https://www.minv.sk/'],
['SI', 'Slovenia', 'Single permit for work and residence, mainly construction, transport and manufacturing.', 'Single permit', '', 'Some', 'Not yet reviewed', '', 'GOV.SI', 'https://www.gov.si/en/'],
['AE', 'United Arab Emirates', 'Employer-sponsored work permits in almost every sector.', 'Work permit (MOHRE)', '', 'Yes', 'Not yet reviewed', '', 'MOHRE', 'https://www.mohre.gov.ae/en/']
];
const REG = {ukie: ['UK', 'IE'], europe: ['DE', 'PL', 'RO', 'HR', 'CZ', 'DK', 'EE', 'FI', 'MT', 'SK', 'SI'], gulf: ['AE', 'QA', 'SA', 'KW', 'OM', 'BH'], canada: ['CA'], nz: ['AU', 'NZ'], japan: ['JP']};
const RN = {ukie: 'UK and Ireland', europe: 'Europe', gulf: 'Gulf', canada: 'Canada', nz: 'Australia and New Zealand', japan: 'Japan'};
const region = this.state.region;
const saveFilter = (f) => { try { window.localStorage.setItem('tsf-jobs-filter', JSON.stringify(f)); } catch (e) {} };
const JOBS = (this.props.jobCountries || ['UK']);
const rowsAll = d.filter(x => !region || REG[region].indexOf(x[0]) !== -1);
const reg = {}; Object.keys(REG).forEach(k => { reg[k] = () => this.setState({ region: k }); });
return { reg: reg, hasRegion: !!region, regionName: region ? RN[region] : '', regionCount: rowsAll.length + (rowsAll.length === 1 ? ' country' : ' countries'), showAll: () => this.setState({ region: '' }), rows: rowsAll.map(x => ({ code: x[0], name: x[1], summary: x[2], route: x[3], nodeg: x[5], change: x[6], guide: x[7], ready: x[7] !== '', soon: x[7] === '', src: x[8], url: x[9], checked: x[6] === 'Not yet reviewed' ? 'full guide coming soon' : 'checked 9 Nov 2026', see: () => saveFilter({ cc: x[0] }), hasJobs: JOBS.indexOf(x[0]) !== -1, noJobs: JOBS.indexOf(x[0]) === -1, stJobs: JOBS.indexOf(x[0]) !== -1, stGuide: JOBS.indexOf(x[0]) === -1 && x[7] !== '', stSoon: JOBS.indexOf(x[0]) === -1 && x[7] === '' })) };
}
}
