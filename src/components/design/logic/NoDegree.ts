// @ts-nocheck
/* eslint-disable */
// Logic script from the design board NoDegree.dc.html.
import { DCLogic } from "../dc-runtime";

export class NoDegreeLogic extends DCLogic {
renderVals() {
const d = [
['Ireland', 'General Employment Permit', 'Healthcare assistant, home carer, meat processor, dairy farm assistant, many trades', 'Possible', 'Salary floor depends on the job and permit; job not on the Ineligible List', 'Relevant experience or QQI-level qualification; English'],
['United Kingdom', 'Seasonal Worker visa', 'Fruit and vegetable picking, poultry work', 'No', 'Up to 6 months; 42,900 places in 2026', 'Physically demanding farm work; recruited through approved scheme operators'],
['United Kingdom', 'Skilled Worker – Temporary Shortage List', 'Technicians, some trades', 'Under review', 'Listed roles only; list changes from 2027', 'Relevant qualification and experience; English'],
['Canada', 'Low-wage LMIA work permit', 'Food processing, hospitality, farm work', 'Sometimes', 'Not processed in cities with 6%+ unemployment', 'Experience; English; employer must pass labour market test'],
['Australia', 'Labour Agreement', 'Aged care, disability support', 'Depends', 'Employer must hold an agreement', 'Relevant qualification; English test'],
['Germany', 'Experience route (non-regulated jobs)', 'Trades and technical jobs with a home qualification', 'Yes', 'Needs a vocational qualification and 2+ years experience', 'Vocational qualification, 2+ years experience; German helps'],
['Romania, Croatia, Poland', 'National work permit', 'Construction, factories, hospitality, delivery', 'Sometimes', 'Permit is for that country only; Romania sets a yearly quota', 'Experience; basic English or local language'],
];
return { rows: d.map(x => ({ country: x[0], route: x[1], jobs: x[2], settle: x[3], limit: x[4], needs: x[5] })) };
}
}
