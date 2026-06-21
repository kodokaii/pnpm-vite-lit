import type { Route } from '@/routes/router.ts';

import { PageHome } from '@/pages/home.ts';
import { PageLogin } from '@/pages/login.ts';
import { Page404 } from '@/pages/404.ts';

export const routes: Route[] = [
    {
        path: new URLPattern({ pathname: '/' }),
        page: PageHome,
    },
    {
        path: new URLPattern({ pathname: '/login' }),
        page: PageLogin,
    },
    {
        path: new URLPattern({}),
        page: Page404,
    },
];
