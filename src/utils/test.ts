import type { BaseElement, BaseElementConstructor } from '@/elements/base-element.ts';

export async function resolveElement<T extends BaseElement>(
    parent: HTMLElement,
    elementType: BaseElementConstructor,
): Promise<T> {
    const element = parent.querySelector(elementType.tagName) as T;
    await element.updateComplete;
    return element;
}

export function shadowQuery(parent: HTMLElement, selector: string): Element | null {
    return parent.shadowRoot?.querySelector(selector) || null;
}

export function shadowQueryAll(parent: HTMLElement, selector: string): NodeListOf<Element> | null {
    return parent.shadowRoot?.querySelectorAll(selector) || null;
}
