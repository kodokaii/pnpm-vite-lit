import { html } from 'lit';

import { BasePage } from '@/pages/page';
import { element } from '@/elements/base-element';

const ELEMENT_TAG = 'page-404';

@element(ELEMENT_TAG)
export class Page404 extends BasePage {
    override render() {
        return html` <h1>Page Not Found</h1> `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [ELEMENT_TAG]: Page404;
    }
}
