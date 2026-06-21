import { LitElement } from 'lit';
import { unsafeStatic, type StaticValue } from 'lit/static-html.js';
import type { Constructor } from 'type-fest';

export abstract class Element extends LitElement {
    static tag: StaticValue;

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

export function element(tag: string) {
    return function <T extends typeof Element & Constructor<Element>>(constructor: T): void {
        constructor.tag = unsafeStatic(tag);
        customElements.define(tag, constructor);
    };
}
