import { BaseElement, type BaseElementConstructor } from '@/elements/base-element.ts';

export async function resolveElement<T extends BaseElement>(
    parent: HTMLElement,
    elementType: BaseElementConstructor<T>,
): Promise<T> {
    let element = parent.querySelector(elementType.tagName) as T;

    if (!element) {
        element = parent.shadowRoot?.querySelector(elementType.tagName) as T;
    }

    if (!element) {
        throw new Error(`Element ${elementType.tagName} not found in parent ${parent.tagName}`);
    }

    await element.updateComplete;
    return element;
}

export function shadowQuery(parent: HTMLElement, selector: string): Element | null {
    return parent.shadowRoot?.querySelector(selector) || null;
}

export function shadowQueryAll(parent: HTMLElement, selector: string): NodeListOf<Element> | null {
    return parent.shadowRoot?.querySelectorAll(selector) || null;
}
