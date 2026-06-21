import { createContext, provide } from '@lit/context';
import { property } from 'lit/decorators.js';
import { html } from 'lit/static-html.js';

import { element, BaseElement } from '@/elements/base-element';
import { BasePage } from '@/pages/page';
import { routes } from '@/routes/routes.ts';
import { warn } from '@/utils/log.ts';

export type Route = {
    path: URLPattern;
    page: typeof BasePage;
};

type RouteResult = {
    url: URLPatternResult;
    page: typeof BasePage;
};

export const routerContext = createContext<RouterPage>('router');

const ELEMENT_TAG = 'page-router';

@element(ELEMENT_TAG)
export class RouterPage extends BaseElement {
    @provide({ context: routerContext })
    router: RouterPage = this;

    @property({ attribute: false })
    routeResult: RouteResult | null = null;

    #updateCB = this.#update.bind(this);

    override connected(): void {
        window.addEventListener('popstate', this.#updateCB);
        this.#update();
    }

    override disconnected(): void {
        window.removeEventListener('popstate', this.#updateCB);
    }

    override render() {
        if (!this.routeResult) {
            return html``;
        }

        const pageTag = this.routeResult.page.tag;
        return html`<${pageTag} .url=${this.routeResult.url}></${pageTag}>`;
    }

    navigate(href: string, replace: boolean = false): boolean {
        const url = new URL(href, window.location.href);
        return this.#navigate(url, replace);
    }

    #findRoute(url: URL): RouteResult | null {
        for (const route of routes) {
            const urlResult = route.path.exec(url.href);
            if (urlResult) {
                return { page: route.page, url: urlResult };
            }
        }
        return null;
    }

    #navigate(url: URL, replace: boolean): boolean {
        const routeResult = this.#findRoute(url);
        if (!routeResult) {
            warn(`[${ELEMENT_TAG}] No route found for url: ${url.href}`);
            return false;
        }

        this.routeResult = routeResult;

        if (replace) {
            window.history.replaceState({}, '', url);
        } else {
            window.history.pushState({}, '', url);
        }

        return true;
    }

    #update() {
        this.navigate(window.location.href, true);
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [ELEMENT_TAG]: RouterPage;
    }
}
