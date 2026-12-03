// @ts-nocheck
/* eslint-disable */
// Logic script from the design board CheckDetails.dc.html.
import { DCLogic } from "../dc-runtime";

export class CheckDetailsLogic extends DCLogic {
constructor(props) {
super(props);
this.state = { asked: true };
}
renderVals() {
const asked = this.state.asked;
return {
asked: asked,
askedYes: asked ? 'true' : 'false',
askedNo: asked ? 'false' : 'true',
yesLabel: asked ? '● Yes' : '○ Yes',
noLabel: asked ? '○ No' : '● No',
pickYes: () => this.setState({ asked: true }),
pickNo: () => this.setState({ asked: false })
};
}
}
