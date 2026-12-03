// @ts-nocheck
/* eslint-disable */
// Logic script from the design board Header.dc.html.
import { DCLogic } from "../dc-runtime";

export class HeaderLogic extends DCLogic {
constructor(props) {
super(props);
this.state = { phone: false, open: false, cur: 'USD', cookie: '' };
this.onCur = (e) => this.setState({ cur: e.detail });
this.onMq = () => { if (this.mq) this.setState({ phone: this.mq.matches }); };
}
componentDidMount() {
try { const v = window.localStorage.getItem('tsf-currency'); if (v === 'USD' || v === 'GBP' || v === 'INR') this.setState({ cur: v }); } catch (e) {}
try { window.addEventListener('tsf-currency', this.onCur); } catch (e) {}
try { const c = window.localStorage.getItem('tsf-cookie-consent'); if (c) this.setState({ cookie: c }); } catch (e) {}
if (typeof window !== 'undefined' && window.matchMedia) {
this.mq = window.matchMedia('(max-width: 1180px)');
this.onMq();
if (this.mq.addEventListener) this.mq.addEventListener('change', this.onMq);
}
}
componentWillUnmount() {
if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq);
try { window.removeEventListener('tsf-currency', this.onCur); } catch (e) {}
}
setCookie(v) {
this.setState({ cookie: v });
try { window.localStorage.setItem('tsf-cookie-consent', v); } catch (e) {}
}
setCur(v) {
this.setState({ cur: v });
try { window.localStorage.setItem('tsf-currency', v); } catch (e) {}
try { window.dispatchEvent(new CustomEvent('tsf-currency', { detail: v })); } catch (e) {}
}
renderVals() {
const open = this.state.open;
const cur = this.state.cur;
return {
phone: this.state.phone,
desk: !this.state.phone,
open: open,
openAttr: open ? 'true' : 'false',
menuLabel: open ? 'Close' : 'Menu',
toggle: () => this.setState({ open: !open }),
usd: cur === 'USD', gbp: cur === 'GBP', inr: cur === 'INR',
pickUSD: () => this.setCur('USD'), pickGBP: () => this.setCur('GBP'), pickINR: () => this.setCur('INR'),
showCookie: !this.state.cookie,
cookieAll: () => this.setCookie('all'), cookieNecessary: () => this.setCookie('necessary')
};
}
}
