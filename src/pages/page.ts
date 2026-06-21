import type { Constructor } from 'type-fest';

import { BaseElement } from '@/elements/base-element';

export abstract class BasePage extends BaseElement {
    url: URLPatternResult | null = null;
}

export type BasePageConstructor = typeof BasePage & Constructor<BasePage>;
