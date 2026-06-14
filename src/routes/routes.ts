import type { Route } from '@/routes/router.ts';

import { PageHome } from '@/pages/home.ts';
import { PageLogin } from '@/pages/login.ts';


export const routes: Route[] = [
	{
		path: new URLPattern({ pathname: "/" }),
		page: PageHome
	},
	{
		path: new URLPattern({ pathname: "/login" }),
		page: PageLogin
	}
];