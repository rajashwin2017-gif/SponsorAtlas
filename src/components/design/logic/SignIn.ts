// @ts-nocheck
/* eslint-disable */
// Logic script from the design board SignIn.dc.html.
import { DCLogic } from "../dc-runtime";

export class SignInLogic extends DCLogic {
constructor(props) { super(props); this.state = { mode: props && props.mode === 'sign' ? 'sign' : 'reg' }; }
renderVals() {
const r = this.state.mode === 'reg';
return {
reg: r, sign: !r,
toReg: () => this.setState({ mode: 'reg' }),
toSign: () => this.setState({ mode: 'sign' }),
heading: r ? 'Create your free account' : 'Welcome back',
cta: r ? 'Create account' : 'Sign in'
};
}
}
