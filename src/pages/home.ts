import { html } from 'lit/static-html.js';

import { Page } from '@/pages/page';
import { element } from '@/elements/element';

export const PAGE_HOME_TAG = 'page-home';

@element(PAGE_HOME_TAG)
export class PageHome extends Page {
    override render() {
        return html`
            <h1>Home Page</h1>
            <route-link href="/login">Go to Login</route-link>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [PAGE_HOME_TAG]: PageHome;
    }
}
