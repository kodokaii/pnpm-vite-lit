import { render } from 'vitest-browser-lit';
import { describe, expect, test } from 'vitest';
import { html } from 'lit/static-html.js';

import { resolveElement } from '@/utils/test.ts';

import { Page404 } from '../404.ts';

async function renderPage404(): Promise<Page404> {
    const screen = render(html`<${Page404.tag}></${Page404.tag}>`);
    return await resolveElement(screen.baseElement, Page404);
}

describe(Page404.name, () => {
    test('renders 404 page', async () => {
        const page = await renderPage404();
        expect(page).not.toBeNull();
    });

    test('renders the correct content', async () => {
        const page = await renderPage404();
        expect(page.shadowRoot?.textContent).toContain('Page Not Found');
    });
});
