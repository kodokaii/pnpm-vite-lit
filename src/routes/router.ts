import { LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";

import { Page } from "@/pages/page";
import { routes } from "@/routes/routes.ts";


export type Route = {
	path: URLPattern;
	page: typeof Page
};

export const ROUTER_TAG = "page-router";

@customElement(ROUTER_TAG)
export class AppRouter extends LitElement {

	@property({ attribute: false })
	currentPage: typeof Page = routes[0].page;

	connectedCallback(): void {
		super.connectedCallback();
		this.navigate(window.location.pathname);
	}

	navigate(pathname: string) {
		for (const route of routes) {
			if (route.path.test({ pathname })) {
				this.currentPage = route.page;
				return;
			}
		}
	}

	render() {
		return this.currentPage.tag(); 
	}
}

declare global {
	interface HTMLElementTagNameMap {
		[ROUTER_TAG]: AppRouter;
	}
}