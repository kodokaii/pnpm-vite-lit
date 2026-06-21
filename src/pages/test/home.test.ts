import { render } from 'vitest-browser-lit';
import { describe, expect, test } from 'vitest';
import { html } from 'lit/static-html.js';

import { PageHome } from '../home.ts';

describe('PageHome', () => {
    test('renders home page', async () => {
        const screen = render(html`<${PageHome.tag}></${PageHome.tag}>`);

        await expect.element(screen.getByText('Home Page')).toBeVisible();
    });
});
