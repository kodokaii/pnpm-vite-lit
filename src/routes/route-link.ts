import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

import { routerContext, RouterPage } from '@/routes/router.ts';
import { consume } from '@lit/context';

import { BaseElement } from '@/elements/base-element';

const ELEMENT_TAG = 'route-link';

@customElement(ELEMENT_TAG)
export class RouteLink extends BaseElement {
    @consume({ context: routerContext })
    router!: RouterPage;

    @property({ type: String })
    href: string = '';

    override render() {
        return html`
            <a href="${this.href}" @click=${this.#handleClick}>
                <slot></slot>
            </a>
        `;
    }

    #handleClick(event: MouseEvent) {
        event.preventDefault();
        this.router.navigate(this.href);
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [ELEMENT_TAG]: RouteLink;
    }
}
