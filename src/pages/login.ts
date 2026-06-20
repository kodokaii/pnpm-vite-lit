import { html } from 'lit';

import { Page, page } from '@/pages/page';

export const PAGE_LOGIN_TAG = 'page-login';

@page(PAGE_LOGIN_TAG)
export class PageLogin extends Page {
    render() {
        return html` <h1>Welcome to the Login Page</h1> `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [PAGE_LOGIN_TAG]: PageLogin;
    }
}
