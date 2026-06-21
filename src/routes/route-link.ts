import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

import { routerContext, PageRouter } from '@/routes/router.ts';
import { consume } from '@lit/context';

import { Element } from '@/elements/element';

export const ROUTE_LINK_TAG = 'route-link';

@customElement(ROUTE_LINK_TAG)
export class RouteLink extends Element {
    @consume({ context: routerContext })
    router!: PageRouter;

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
        [ROUTE_LINK_TAG]: RouteLink;
    }
}
