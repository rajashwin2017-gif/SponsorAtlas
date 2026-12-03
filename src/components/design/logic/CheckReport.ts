// @ts-nocheck
/* eslint-disable */
// Logic script from the design board CheckReport.dc.html.
import { DCLogic } from "../dc-runtime";

export class CheckReportLogic extends DCLogic {
renderVals() {
const rows = [
['01', 'Sponsor register', 'No warning sign found', 'An employer with this name and town is on the register: Worker licence, A-rated, Skilled Worker route. This doesn’t confirm this particular vacancy.', 'Home Office register published 8 Nov 2026'],
['02', 'Employer identity', 'Inconclusive', 'Two company records have similar names. A reviewer needs to confirm which one issued the advert.', 'Companies House · checked 9 Nov 2026'],
['03', 'Sector registration', 'Not checked', 'Care work in England may need CQC registration. Queued for a manual check.', 'Manual check pending'],
['04', 'Website and sender', 'Concern', 'The recruiter wrote from a free email address, not the employer’s own domain. This is a warning sign, not proof of fraud.', 'recruiter-message.png'],
['05', 'Recruiter authority', 'Not checked', 'Only the employer can confirm this recruiter is authorised. Needs your permission to contact them.', 'Awaiting permission'],
['06', 'Vacancy exists', 'Inconclusive', 'Not listed on the employer’s careers page today. That doesn’t prove the job is fake.', 'Careers page · checked 9 Nov 2026'],
['07', 'Sponsorship for this role', 'Not checked', 'The advert says sponsorship is available. That remains a claim until the employer confirms it.', 'job-advert.pdf · page 1'],
['08', 'Duties and job code', 'Inconclusive', 'No occupation code was given. We don’t assign codes; ask the employer or a regulated adviser.', 'job-advert.pdf · page 1–2'],
['09', 'Pay and hours', 'Concern', 'The salary differs: £26,500 a year in the advert, £23,000 a year in the recruiter’s message.', 'job-advert.pdf · page 2 · recruiter-message.png'],
['13', 'Payment requests', 'Concern', 'You were asked to pay a “CoS fee”. Skilled Worker sponsors generally can’t pass CoS costs on to workers. Provisional – a reviewer will confirm.', 'recruiter-message.png · rule version [v1]'],
['14', 'Real work', 'Not checked', 'Needs the employer to confirm the workplace, manager and hours.', 'Awaiting permission']
];
return {
checks: rows.map(r => ({ id: r[0], name: r[1], state: r[2], text: r[3], source: r[4], isSup: r[2]==='No warning sign found', isCon: r[2]==='Concern', isInc: r[2]==='Inconclusive', isNot: r[2]==='Not checked', isNa: r[2]==='Not applicable' }))
};
}
}
