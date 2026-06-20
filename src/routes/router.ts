import { createContext, provide } from '@lit/context';
import { customElement, property, state } from 'lit/decorators.js';

import { Element } from '@/elements/element';
import { Page } from '@/pages/page';
import { routes, specificRoutes } from '@/routes/routes.ts';

export type Route = {
    path: URLPattern;
    page: typeof Page;
};

export type SpecificRoute = {
    notFound: typeof Page;
};

export const routerContext = createContext<PageRouter>('router');

export const ROUTER_TAG = 'page-router';

@customElement(ROUTER_TAG)
export class PageRouter extends Element {
    @state()
    @provide({ context: routerContext })
    router: PageRouter = this;

    @property({ attribute: false })
    currentPage: typeof Page = routes[0].page;

    #updateCB = this.#update.bind(this);

    override connected(): void {
        window.addEventListener('popstate', this.#updateCB);
        this.#update();
    }

    override disconnected(): void {
        window.removeEventListener('popstate', this.#updateCB);
    }

    navigate(pathname: string, replace: boolean = false) {
        const route = routes.find((route) => route.path.test({ pathname }));

        if (route) {
            this.currentPage = route.page;
        } else {
            this.currentPage = specificRoutes.notFound;
        }

        if (replace) {
            window.history.replaceState({}, '', pathname);
        } else {
            window.history.pushState({}, '', pathname);
        }
    }

    render() {
        return this.currentPage.tag();
    }

    #update() {
        this.navigate(window.location.pathname, true);
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [ROUTER_TAG]: PageRouter;
    }
}
