import { describe, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-lit';
import { html } from 'lit/static-html.js';

import { resolveElement } from '@/utils/test.ts';

import { BaseElement, element } from '../base-element.ts';

@element('fake-base-element')
class FakeBaseElement extends BaseElement {
    override render() {
        return html`<slot></slot>`;
    }
}

async function renderFakeBaseElement(): Promise<FakeBaseElement> {
    const screen = render(html`<${FakeBaseElement.tag}></${FakeBaseElement.tag}>`);
    return await resolveElement(screen.baseElement, FakeBaseElement);
}

const connectedSpy = vi.spyOn(FakeBaseElement.prototype, 'connected');
const disconnectedSpy = vi.spyOn(FakeBaseElement.prototype, 'disconnected');

describe(BaseElement.name, () => {
    test('element decorator sets tag', () => {
        expect(FakeBaseElement.tag).toBeDefined();
    });

    test('element decorator sets tagName', () => {
        expect(FakeBaseElement.tagName).toBe('fake-base-element');
    });

    test('element decorator registers the custom element', () => {
        expect(customElements.get('fake-base-element')).toBe(FakeBaseElement);
    });

    test('connected() is called on connectedCallback', async () => {
        connectedSpy.mockClear();

        await renderFakeBaseElement();

        expect(connectedSpy).toHaveBeenCalledOnce();
    });

    test('disconnected() is called on disconnectedCallback', async () => {
        disconnectedSpy.mockClear();

        const fakeElement = await renderFakeBaseElement();

        fakeElement.remove();

        expect(disconnectedSpy).toHaveBeenCalledOnce();
    });
});
