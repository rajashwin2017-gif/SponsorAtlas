// @ts-nocheck
/* eslint-disable */
// Logic script from the design board SocCodes.dc.html.
import { DCLogic } from "../dc-runtime";

export class SocCodesLogic extends DCLogic {
renderVals() {
const d = [
['6135', 'Care workers and home carers', 'care assistant, home carer (closed to new overseas applicants since 22 July 2025)'],
['2134', 'Programmers and software development professionals', 'software engineer, developer, programmer'],
['5434', 'Chefs', 'chef, head chef, sous chef']
];
return { codes: d.map(x => ({ code: x[0], title: x[1], examples: x[2] })) };
}
}
