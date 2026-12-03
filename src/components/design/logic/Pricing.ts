// @ts-nocheck
/* eslint-disable */
// Logic script from the design board Pricing.dc.html.
import { DCLogic } from "../dc-runtime";

export class PricingLogic extends DCLogic {
constructor(props) { super(props); this.state = { period: 'monthly', cur: 'USD' }; this.onCur = (e) => this.setState({ cur: e.detail }); }
componentDidMount() {
try { const v = window.localStorage.getItem('tsf-currency'); if (v === 'USD' || v === 'GBP' || v === 'INR') this.setState({ cur: v }); } catch (e) {}
try { window.addEventListener('tsf-currency', this.onCur); } catch (e) {}
}
componentWillUnmount() { try { window.removeEventListener('tsf-currency', this.onCur); } catch (e) {} }
setCur(v) {
this.setState({ cur: v });
try { window.localStorage.setItem('tsf-currency', v); } catch (e) {}
try { window.dispatchEvent(new CustomEvent('tsf-currency', { detail: v })); } catch (e) {}
}
renderVals() {
const m = this.state.period === 'monthly';
const g = this.state.cur;
const GBP = this.props.gbp || { pm: 9.99, xm: 14.99, pp: 24.99, xp: 39.99 };
const FX = this.props.fx || { GBP: 1, USD: 1.338, INR: 129.1 };
const money = (gbp, c) => { const v = gbp * FX[c]; return c === 'GBP' ? '£' + v.toFixed(2) : c === 'USD' ? 'US$' + v.toFixed(2) : '₹' + Math.round(v).toLocaleString('en-IN'); };
const P = {}; ['GBP', 'USD', 'INR'].forEach(c => { P[c] = { pm: money(GBP.pm, c), xm: money(GBP.xm, c), pp: money(GBP.pp, c), xp: money(GBP.xp, c), m: money(GBP.pm, c), p: money(GBP.pp, c) }; });
const rows = [
['Search all jobs and employers', '✓', '✓'],
['Sponsorship label on every job', '✓', '✓'],
['Official licence details', '✓', '✓'],
['Save jobs and job alerts', '✓', '✓'],
['UK job and offer checks', '✓', '✓'],
['Employer sponsorship history (UK)', '–', '✓'],
['Strength and Opportunity breakdowns', '–', '✓']
];
return {
monthly: m, pass: !m,
pickMonthly: () => this.setState({ period: 'monthly' }),
pickPass: () => this.setState({ period: 'pass' }),
usd: g === 'USD', gbp: g === 'GBP', inr: g === 'INR',
pickUSD: () => this.setCur('USD'), pickGBP: () => this.setCur('GBP'), pickINR: () => this.setCur('INR'),
curName: (g === 'USD' ? 'US dollars (US$)' : g === 'INR' ? 'Indian rupees (₹)' : 'pounds sterling (£)'),
pm: P[g].pm, xm: P[g].xm, pp: P[g].pp, xp: P[g].xp,
proPrice: m ? P[g].pm : P[g].pp,
plusPrice: m ? P[g].xm : P[g].xp,
unit: m ? '/ month' : 'for 3 months',
terms: m ? 'Renews monthly until you cancel. Cancel anytime.' : 'Paid once. 3 months of access, no automatic renewal.',
rows: rows.map(r => ({ f: r[0], a: r[1], b: r[2] }))
};
}
}
