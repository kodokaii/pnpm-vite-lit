import { LitElement } from 'lit';

export abstract class Element extends LitElement {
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
