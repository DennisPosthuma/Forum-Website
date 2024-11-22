export class DetailpagelinkController {
    public view: HTMLElement;

    public constructor(view: HTMLElement) {
        this.view = view;
    }

    public onClickLink(): void {
        window.location.href = "detailpagina.html";
    }
};
