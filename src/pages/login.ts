import { html } from 'lit';

import { Page } from '@/pages/page';
import { element } from '@/elements/element';

export const PAGE_LOGIN_TAG = 'page-login';

@element(PAGE_LOGIN_TAG)
export class PageLogin extends Page {
    override render() {
        console.log('Rendering login page');
        console.log('URL:', this.url);
        return html` <h1>Login Page</h1> `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [PAGE_LOGIN_TAG]: PageLogin;
    }
}
