import { createContext, provide } from '@lit/context';
import { property } from 'lit/decorators.js';

import { element, Element } from '@/elements/element';
import { Page } from '@/pages/page';
import { routes } from '@/routes/routes.ts';
import { html } from 'lit/static-html.js';

export type Route = {
    path: URLPattern;
    page: typeof Page;
};

type RouteResult = {
    url: URLPatternResult;
    page: typeof Page;
};

export const routerContext = createContext<PageRouter>('router');

export const PAGE_ROUTER_TAG = 'page-router';

@element(PAGE_ROUTER_TAG)
export class PageRouter extends Element {
    @provide({ context: routerContext })
    router: PageRouter = this;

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

    #navigate(url: URL, replace: boolean = false): boolean {
        const routeResult = this.#findRoute(url);
        if (!routeResult) {
            console.warn(`[${PAGE_ROUTER_TAG}] No route found for url: ${url.href}`);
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
        [PAGE_ROUTER_TAG]: PageRouter;
    }
}
