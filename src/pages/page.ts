import { Element } from '@/elements/element';

export abstract class Page extends Element {
    url: URLPatternResult | null = null;
}
