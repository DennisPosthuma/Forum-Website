// Controller.ts
export abstract class Controller {
    protected view: HTMLElement;

    public constructor(view: HTMLElement) {
        this.view = view;
    }

    public abstract render(): void | Promise<void>;
}
