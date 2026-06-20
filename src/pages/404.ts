import { html } from 'lit';

import { Page, page } from '@/pages/page';

export const PAGE_404_TAG = 'page-404';

@page(PAGE_404_TAG)
export class Page404 extends Page {
    render() {
        return html` <h1>Page Not Found</h1> `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [PAGE_404_TAG]: Page404;
    }
}
