import { render } from 'vitest-browser-lit';
import { describe, expect, test } from 'vitest';
import { html } from 'lit/static-html.js';

import { resolveElement } from '@/utils/test.ts';

import { PageHome } from '../home.ts';

async function renderPageHome(): Promise<PageHome> {
    const screen = render(html`<${PageHome.tag}></${PageHome.tag}>`);
    return await resolveElement(screen.baseElement, PageHome);
}

describe(PageHome.name, () => {
    test('renders home page', async () => {
        const page = await renderPageHome();
        expect(page).not.toBeNull();
    });

    test('renders the correct content', async () => {
        const page = await renderPageHome();
        expect(page.shadowRoot?.textContent).toContain('Home Page');
    });
});
