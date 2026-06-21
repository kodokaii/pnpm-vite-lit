import { html } from 'lit';

import { BasePage } from '@/pages/page';
import { element } from '@/elements/base-element';

const ELEMENT_TAG = 'page-login';

@element(ELEMENT_TAG)
export class PageLogin extends BasePage {
    override render() {
        return html` <h1>Login Page</h1> `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [ELEMENT_TAG]: PageLogin;
    }
}
