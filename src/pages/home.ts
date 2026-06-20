import { page, Page } from '@/pages/page';

import { html } from 'lit/static-html.js';

export const PAGE_HOME_TAG = 'page-home';

@page(PAGE_HOME_TAG)
export class PageHome extends Page {
    render() {
        return html`
            <h1>Welcome to the Home Page</h1>
            <route-link href="/login">Go to Login</route-link>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [PAGE_HOME_TAG]: PageHome;
    }
}
