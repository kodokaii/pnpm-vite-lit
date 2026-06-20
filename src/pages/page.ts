import type {Constructor} from 'type-fest';
import type {TemplateResult} from 'lit';

import {html, unsafeStatic, type StaticValue} from 'lit/static-html.js';

import {Element} from '@/elements/element';

export abstract class Page extends Element {
    static tagName: StaticValue;

    static tag(): TemplateResult {
        return html`<${this.tagName}></${this.tagName}>`;
    }
}

export function page(tagName: string) {
    return function <T extends typeof Page & Constructor<Page>>(
        constructor: T
    ): void {
        constructor.tagName = unsafeStatic(tagName);
        customElements.define(tagName, constructor);
    };
}
