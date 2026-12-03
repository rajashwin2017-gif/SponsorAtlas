// @ts-nocheck
/* eslint-disable */
// Logic script from the design board Checkout.dc.html.
import { DCLogic } from "../dc-runtime";

export class CheckoutLogic extends DCLogic {
constructor(props) {
super(props);
this.state = { period: props && props.period === 'pass' ? 'pass' : 'monthly', cur: 'USD' };
this.onCur = (e) => this.setState({ cur: e.detail });
}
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
const price = m ? P[g].m : P[g].p;
const fmtDate = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const now = new Date();
const RENEW = fmtDate(new Date(now.getFullYear(), now.getMonth() + 1, now.getDate()));
const PASS_END = fmtDate(new Date(now.getFullYear(), now.getMonth() + 3, now.getDate()));
return {
monthly: m, pass: !m,
pickMonthly: () => this.setState({ period: 'monthly' }),
pickPass: () => this.setState({ period: 'pass' }),
usd: g === 'USD', gbp: g === 'GBP', inr: g === 'INR',
pickUSD: () => this.setCur('USD'), pickGBP: () => this.setCur('GBP'), pickINR: () => this.setCur('INR'),
curName: (g === 'USD' ? 'US dollars (US$)' : g === 'INR' ? 'Indian rupees (₹)' : 'pounds sterling (£)'),
curCode: g === 'USD' ? 'USD (US$)' : g === 'INR' ? 'INR (₹)' : 'GBP (£)',
price: price,
planName: m ? 'Pro – monthly' : 'Pro – 3-month pass',
unit: m ? 'per month' : 'paid once',
renewLabel: m ? 'Renewal' : 'Ends',
fxNote: g === 'GBP' ? 'Our prices are set in pounds.' : 'This is the exact equivalent of ' + P.GBP[m ? 'm' : 'p'] + ' at today\u2019s exchange rate (£1 = ' + (g === 'USD' ? 'US$' + FX.USD.toFixed(3) : '₹' + FX.INR.toFixed(2)) + '). It is fixed for this payment.',
renewText: m ? (g === 'GBP' ? 'Renews on ' + RENEW + ' and every month after, at ' + P.GBP.m + ', until you cancel.' : 'Renews on ' + RENEW + ' and every month after, at the equivalent of ' + P.GBP.m + ' on each renewal date (today ' + price + '), until you cancel.') : 'Access ends on ' + PASS_END + '. It never renews automatically.',
noticeTag: m ? 'RENEWAL REMINDER · PREVIEW' : 'EXPIRY REMINDER · PREVIEW',
noticeTitle: m ? 'Your Pro plan renews in 7 days' : 'Your Pro pass ends in 7 days',
noticeText: m ? (g === 'GBP' ? 'On ' + RENEW + ' we’ll charge ' + P.GBP.m + '. Cancel any time before then in My account.' : 'On ' + RENEW + ' we’ll charge the equivalent of ' + P.GBP.m + ' in your currency (about ' + price + ' at today’s rate). Cancel any time before then in My account.') : 'Your pass ends on ' + PASS_END + '. You won’t be charged again.'
};
}
}
