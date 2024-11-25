import { MenuController } from "../controllers/MenuController";

export class MenuView {
    private menuController: MenuController;
    private sidebarMenu: HTMLElement | null;
    private hamburgerButton: HTMLElement | null;

    public constructor() {
        this.menuController = new MenuController();
        this.sidebarMenu = document.getElementById("sidebarMenu");
        this.hamburgerButton = document.getElementById("hamburgerButton");
    }

    public async renderMenu(): Promise<void> {
        if (!this.sidebarMenu) {
            console.error("#sidebarMenu element niet gevonden.");
            return;
        }

        try {
            // Haal menu HTML op via de controller
            const menuHTML: string = await this.menuController.getMenuHTML();
            this.sidebarMenu.innerHTML = menuHTML;

            // Bind functionaliteiten
            this.bindLogout();
            this.bindToggleMenu();

            console.log("Menu succesvol geladen:", menuHTML);
        }
        catch (error) {
            console.error("Fout bij het renderen van het menu:", error);
        }
    }

    private bindLogout(): void {
        const logoutButton: HTMLElement | null = this.sidebarMenu ? this.sidebarMenu.querySelector("button[data-logout]") : null;
        if (logoutButton) {
            logoutButton.addEventListener("click", () => {
                const confirmation: boolean = confirm("Weet je zeker dat je wilt uitloggen?");
                if (confirmation) {
                    sessionStorage.clear();
                    window.location.href = "/index.html";
                }
            });
        }
    }

    private bindToggleMenu(): void {
        if (this.hamburgerButton && this.sidebarMenu) {
            this.hamburgerButton.addEventListener("click", () => {
                this.sidebarMenu?.classList.toggle("active"); // Toggle de actieve klasse
            });
        }
    }
}

// Initialiseer de MenuView zodra de DOM geladen is
document.addEventListener("DOMContentLoaded", async () => {
    const menuView: MenuView = new MenuView();
    try {
        await menuView.renderMenu();
    }
    catch (error) {
        console.error("Fout bij het initialiseren van het menu:", error);
    }
});
