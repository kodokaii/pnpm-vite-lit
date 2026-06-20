import {render} from 'vitest-browser-lit';
import {describe, expect, test} from 'vitest';

import {PageHome} from '../home.ts';

describe('PageHome', () => {
    test('renders home page', async () => {
        const screen = render(PageHome.tag());

        await expect
            .element(screen.getByText('Welcome to the Home Page'))
            .toBeVisible();
    });
});
