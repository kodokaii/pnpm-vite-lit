import { describe, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-lit';
import { html } from 'lit/static-html.js';

import { resolveElement, shadowQuery } from '@/utils/test.ts';
import { BasePage } from '@/pages/page';
import { element } from '@/elements/base-element.ts';

vi.mock('@/routes/routes.ts', () => {
    @element('fake-home')
    class FakeHome extends BasePage {
        override render() {
            return html`<h1>Fake Home</h1>`;
        }
    }

    @element('fake-about')
    class FakeAbout extends BasePage {
        override render() {
            return html`<h1>Fake About</h1>`;
        }
    }

    return {
        routes: [
            { path: new URLPattern({ pathname: '/' }), page: FakeHome },
            { path: new URLPattern({ pathname: '/about' }), page: FakeAbout },
        ],
    };
});

import { RouterPage } from '../router.ts';

async function renderRouter(href: string): Promise<RouterPage> {
    window.history.replaceState({}, '', href);
    const screen = render(html`<${RouterPage.tag}></${RouterPage.tag}>`);
    return await resolveElement(screen.baseElement, RouterPage);
}

describe(RouterPage.name, () => {
    const replaceSpy = vi.spyOn(window.history, 'replaceState');
    const pushSpy = vi.spyOn(window.history, 'pushState');
    const removeSpy = vi.spyOn(window, 'removeEventListener');

    test('renders fake-home for /', async () => {
        const router = await renderRouter('/');

        expect(shadowQuery(router, 'fake-home')).not.toBeNull();
    });

    test('renders fake-about for /about', async () => {
        const router = await renderRouter('/about');

        expect(shadowQuery(router, 'fake-about')).not.toBeNull();
    });

    test('renders nothing for an unmatched URL', async () => {
        const router = await renderRouter('/unknown');

        expect(router.shadowRoot?.children.length).toBe(0);
    });

    test('navigate() returns true for a matched URL', async () => {
        const router = await renderRouter('/');

        const result = router.navigate('/about');
        expect(result).toBe(true);
    });

    test('navigate() returns false for an unmatched URL', async () => {
        const router = await renderRouter('/');

        const result = router.navigate('/unknown');
        expect(result).toBe(false);
    });

    test('navigate() updates window.location', async () => {
        const router = await renderRouter('/');

        router.navigate('/about');
        expect(window.location.pathname).toBe('/about');
    });

    test('navigate() with url parameters and hash updates window.location correctly', async () => {
        const router = await renderRouter('/');

        router.navigate('/about?foo=bar#section1');
        expect(window.location.pathname).toBe('/about');
        expect(window.location.search).toBe('?foo=bar');
        expect(window.location.hash).toBe('#section1');
    });

    test('navigate() with replace=true calls replaceState', async () => {
        const router = await renderRouter('/');

        replaceSpy.mockClear();
        pushSpy.mockClear();

        router.navigate('/about', true);

        expect(replaceSpy).toHaveBeenCalled();
        expect(pushSpy).not.toHaveBeenCalled();
    });

    test('navigate() with replace=false calls pushState', async () => {
        const router = await renderRouter('/');

        replaceSpy.mockClear();
        pushSpy.mockClear();

        router.navigate('/about', false);

        expect(pushSpy).toHaveBeenCalled();
        expect(replaceSpy).not.toHaveBeenCalled();
    });

    test('reacts to popstate event', async () => {
        const router = await renderRouter('/about');
        expect(shadowQuery(router, 'fake-about')).not.toBeNull();

        window.history.replaceState({}, '', '/');
        window.dispatchEvent(new PopStateEvent('popstate'));
        await router.updateComplete;

        expect(shadowQuery(router, 'fake-home')).not.toBeNull();
    });

    test('removes popstate listener on disconnect', async () => {
        const router = await renderRouter('/');

        removeSpy.mockClear();

        router.remove();

        expect(removeSpy).toHaveBeenCalledWith('popstate', expect.any(Function));
    });
});
