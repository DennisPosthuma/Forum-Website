export class PostController {
    public constructor(private view: HTMLElement) {
        this.view = view;
    };

    private GetInputdata(): { title: string; comment: string } {
        const title: string = (this.view.querySelector("#titel") as HTMLInputElement).value;
        const comment: string = (this.view.querySelector("#comment") as HTMLInputElement).value;
        return { title, comment };
    }

    public onClickLogin(): Promise<void> {
        const { title, comment } = this.GetInputdata();
        console.log(title);
        console.log(comment);
    }
};
