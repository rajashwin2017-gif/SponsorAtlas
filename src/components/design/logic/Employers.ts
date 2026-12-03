// @ts-nocheck
/* eslint-disable */
// Logic script from the design board Employers.dc.html.
import { DCLogic } from "../dc-runtime";

export class EmployersLogic extends DCLogic {
renderVals() {
const d = [
['Health Education England', 'Birmingham', 'Skilled Worker', 'Healthcare', '–'],
['Tata Consultancy Services', 'London', 'Global Business Mobility', 'Technology', '–'],
['Cognizant Worldwide Limited', 'London', 'Skilled Worker, GBM', 'Technology', '–'],
["Guy's and St Thomas' NHS Foundation Trust", 'London', 'Skilled Worker', 'Healthcare', '4,994'],
['Manchester University NHS Foundation Trust', 'Manchester', 'Skilled Worker', 'Healthcare', '–'],
['Accenture (UK) Limited', 'London', 'Skilled Worker, GBM', 'Technology', '–'],
['Karro Food Limited', 'Malton', 'Skilled Worker', 'Food production', '–'],
['Roofoods Ltd (Deliveroo)', 'London', 'Skilled Worker, GBM', 'Hospitality', '–'],
['The General Council of the Bar', 'London', 'Skilled Worker, GAE', 'Professional services', '–']
];
return { rows: d.map(x => ({ name: x[0], town: x[1], route: x[2], sector: x[3], cos: x[4] })) };
}
}
