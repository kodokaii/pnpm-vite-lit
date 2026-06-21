import { html } from 'lit/static-html.js';

import { BasePage } from '@/pages/page';
import { element } from '@/elements/base-element';

const ELEMENT_TAG = 'page-home';

@element(ELEMENT_TAG)
export class PageHome extends BasePage {
    override render() {
        return html`
            <h1>Home Page</h1>
            <route-link href="/login">Go to Login</route-link>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [ELEMENT_TAG]: PageHome;
    }
}
