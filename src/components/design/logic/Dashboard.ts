// @ts-nocheck
/* eslint-disable */
// Logic script from the design board Dashboard.dc.html.
import { DCLogic } from "../dc-runtime";

export class DashboardLogic extends DCLogic {
constructor(props) { super(props); this.state = { cur: 'USD' }; this.onCur = (e) => this.setState({ cur: e.detail }); }
componentDidMount() {
try { const v = window.localStorage.getItem('tsf-currency'); if (v === 'USD' || v === 'GBP' || v === 'INR') this.setState({ cur: v }); } catch (e) {}
try { window.addEventListener('tsf-currency', this.onCur); } catch (e) {}
}
componentWillUnmount() { try { window.removeEventListener('tsf-currency', this.onCur); } catch (e) {} }
renderVals() {
const g = this.state.cur;
const FX = this.props.fx || { GBP: 1, USD: 1.338, INR: 129.1 }; const v = 9.99 * FX[g];
return { price: g === 'USD' ? 'US$' + v.toFixed(2) : g === 'INR' ? '₹' + Math.round(v).toLocaleString('en-IN') : '£' + v.toFixed(2), curName: g === 'USD' ? 'US$' : g === 'INR' ? '₹ INR' : '£ GBP', cols: [
{ name: 'Saved', count: '3', items: [{ t: 'Senior Care Assistant', p: 'Birmingham' }, { t: 'Home Care Assistant', p: 'Birmingham' }] },
{ name: 'Applied', count: '2', items: [{ t: 'Care Assistant – Nights', p: 'Solihull' }] },
{ name: 'Interview', count: '1', items: [{ t: 'Support Worker', p: 'Birmingham' }] },
{ name: 'Offer', count: '0', items: [] },
{ name: 'Closed', count: '1', items: [{ t: 'Healthcare Assistant', p: 'West Bromwich' }] }
] };
}
}
