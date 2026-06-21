import { LitElement } from 'lit';
import { unsafeStatic, type StaticValue } from 'lit/static-html.js';
import type { Constructor } from 'type-fest';

export abstract class BaseElement extends LitElement {
    static tag: StaticValue;
    static tagName: string;

    connected(): void {}

    disconnected(): void {}

    connectedCallback(): void {
        super.connectedCallback();
        this.connected();
    }

    disconnectedCallback(): void {
        super.disconnectedCallback();
        this.disconnected();
    }
}

export type BaseElementConstructor<T = BaseElement> = typeof BaseElement & Constructor<T>;

export function element(tag: string) {
    return function (constructor: BaseElementConstructor) {
        constructor.tag = unsafeStatic(tag);
        constructor.tagName = tag;
        customElements.define(tag, constructor);
    };
}
