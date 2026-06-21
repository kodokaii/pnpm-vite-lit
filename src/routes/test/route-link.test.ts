import { describe, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-lit';
import { html } from 'lit';
import { provide } from '@lit/context';

import { routerContext } from '@/routes/router.ts';
import { resolveElement, shadowQuery } from '@/utils/test.ts';
import { RouterPage } from '@/routes/router.ts';
import { BaseElement, element } from '@/elements/base-element.ts';

import { RouteLink } from '../route-link.ts';

const navigateMock = vi.fn();

const clickEventConfig: MouseEventInit = { bubbles: true, cancelable: true };

@element('fake-router-provider')
class FakeRouterProvider extends BaseElement {
    @provide({ context: routerContext })
    router = { navigate: navigateMock } as unknown as RouterPage;

    override render() {
        return html`<slot></slot>`;
    }
}

async function renderRouteLink(href: string, label: string = ''): Promise<RouteLink> {
    const screen = render(html`
        <fake-router-provider>
            <route-link href=${href}>${label}</route-link>
        </fake-router-provider>
    `);
    const provider = await resolveElement(screen.baseElement, FakeRouterProvider);
    const link = await resolveElement(provider, RouteLink);

    return link;
}

describe(RouteLink.name, () => {
    test('renders an anchor with the correct href', async () => {
        const link = await renderRouteLink('/about');
        const anchor = shadowQuery(link, 'a');

        expect(anchor).not.toBeNull();
        expect(anchor?.getAttribute('href')).toBe('/about');
    });

    test('renders slot content', async () => {
        const link = await renderRouteLink('/about', 'Go to about');

        expect(link.textContent?.trim()).toBe('Go to about');
    });

    test('calls router.navigate() on click', async () => {
        const link = await renderRouteLink('/about');
        const anchor = shadowQuery(link, 'a');

        navigateMock.mockClear();

        const clickEvent = new MouseEvent('click', clickEventConfig);
        anchor?.dispatchEvent(clickEvent);

        expect(navigateMock).toHaveBeenCalledWith('/about');
    });

    test('prevents default on click', async () => {
        const link = await renderRouteLink('/about');
        const anchor = shadowQuery(link, 'a');

        const clickEvent = new MouseEvent('click', clickEventConfig);
        anchor?.dispatchEvent(clickEvent);

        expect(clickEvent.defaultPrevented).toBe(true);
    });

    test('navigates to updated href when property changes', async () => {
        const link = await renderRouteLink('/about');
        const anchor = shadowQuery(link, 'a');

        link.href = '/contact';
        await link.updateComplete;

        navigateMock.mockClear();

        const clickEvent = new MouseEvent('click', clickEventConfig);
        anchor?.dispatchEvent(clickEvent);

        expect(navigateMock).toHaveBeenCalledWith('/contact');
    });
});
