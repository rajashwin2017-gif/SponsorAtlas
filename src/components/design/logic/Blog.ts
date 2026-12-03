// @ts-nocheck
/* eslint-disable */
// Logic script from the design board Blog.dc.html.
import { DCLogic } from "../dc-runtime";

export class BlogLogic extends DCLogic {
renderVals() {
const d = [
['SPONSORSHIP BASICS', 'Sponsor licence or sponsored job? Why the difference matters', 'An employer on the register can sponsor – but that doesn’t mean every role they advertise will.', 5],
['SPONSORSHIP BASICS', 'What is a Certificate of Sponsorship?', 'What a CoS is, who assigns it, and why a PDF alone can’t prove one is genuine.', 6],
['AVOIDING SCAMS', 'Can a recruiter ask you to pay for a UK job?', 'Which costs are normal for applicants, and which payment requests should make you stop and check.', 7],
['JOB SEARCH TIPS', 'How to find care jobs with visa sponsorship', 'Where to look, what to filter for, and questions to ask before you apply.', 5],
['SPONSORSHIP BASICS', 'SOC codes explained in plain English', 'What occupation codes are, why they matter, and where to check the current rules.', 4],
['JOB SEARCH TIPS', 'Reading a UK job advert: salary, hours and sponsorship', 'How to check the details that matter most before you spend time on an application.', 4]
];
const shorts = ['Licence vs sponsored job', 'What is a CoS?', 'Should you ever pay?', 'Finding care jobs', 'SOC codes explained', 'Reading a job advert'];
return { posts: d.map((x, i) => ({ cat: x[0], title: x[1], blurb: x[2], mins: x[3], short: shorts[i], scam: x[0] === 'AVOIDING SCAMS', basic: x[0] === 'SPONSORSHIP BASICS', tip: x[0] === 'JOB SEARCH TIPS' })) };
}
}
