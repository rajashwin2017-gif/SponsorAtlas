// @ts-nocheck
/* eslint-disable */
// Logic script from the design board Testimonials.dc.html.
import { DCLogic } from "../dc-runtime";

export class TestimonialsLogic extends DCLogic {
renderVals() {
const s = ['HEALTHCARE', 'TECHNOLOGY', 'HOSPITALITY', 'HEALTHCARE', 'ENGINEERING', 'EDUCATION'];
return { cards: s.map((x, i) => ({ sector: x, ini: '[' + (i + 1) + ']' })) };
}
}
