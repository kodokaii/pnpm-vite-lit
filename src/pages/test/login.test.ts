import { render } from 'vitest-browser-lit';
import { describe, expect, test } from 'vitest';
import { html } from 'lit/static-html.js';

import { resolveElement } from '@/utils/test.ts';

import { PageLogin } from '../login.ts';

async function renderPageLogin(): Promise<PageLogin> {
    const screen = render(html`<${PageLogin.tag}></${PageLogin.tag}>`);
    return await resolveElement(screen.baseElement, PageLogin);
}

describe(PageLogin.name, () => {
    test('renders login page', async () => {
        const page = await renderPageLogin();
        expect(page).not.toBeNull();
    });

    test('renders the correct content', async () => {
        const page = await renderPageLogin();
        expect(page.shadowRoot?.textContent).toContain('Login Page');
    });
});
