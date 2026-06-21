import { html } from 'lit';

import { Page } from '@/pages/page';
import { element } from '@/elements/element';

export const PAGE_404_TAG = 'page-404';

@element(PAGE_404_TAG)
export class Page404 extends Page {
    override render() {
        return html` <h1>Page Not Found</h1> `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [PAGE_404_TAG]: Page404;
    }
}
