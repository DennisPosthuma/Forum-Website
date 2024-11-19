// navbarController.ts
export class NavbarController {
    public constructor(public view: HTMLElement) {
        this.view = view;
    }

    public manageNavbar(): void {
        const logoutButton: HTMLButtonElement | null = document.querySelector("#logout_button");
        const loginLink: HTMLAnchorElement | null = document.querySelector("#loginLink");
        const usernameDisplay: HTMLSpanElement | null = document.querySelector("#username_display");

        if (logoutButton && loginLink && usernameDisplay) {
            const username: string | null = sessionStorage.getItem("username");

            if (username) {
                loginLink.style.display = "none";
                logoutButton.style.display = "inline-block";
                usernameDisplay.style.display = "inline-block";
                usernameDisplay.textContent = `Welkom, ${username}`;

                logoutButton.addEventListener("click", () => {
                    sessionStorage.clear();
                    window.location.href = "/index.html";
                });
            }
            else {
                loginLink.style.display = "inline-block";
                logoutButton.style.display = "none";
                usernameDisplay.style.display = "none";
            }
        }
    }
}
