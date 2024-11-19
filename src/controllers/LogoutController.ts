export class LogoutController {
    public view: HTMLElement;

    public constructor(view: HTMLElement) {
        this.view = view;
    }

    public onClickLogout(): void {
        const confirmation: boolean = confirm("Weet je zeker dat je wilt uitloggen?");
        if (confirmation) {
            // Clear session storage
            sessionStorage.clear();
            // Redirect to homepage
            window.location.href = "index.html";
        }
    }
}
