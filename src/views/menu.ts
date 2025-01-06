import { MenuController } from "../controllers/MenuController";

export class MenuView {
    private menuController: MenuController;
    private sidebarMenu: HTMLElement | null;
    private hamburgerButton: HTMLElement | null;

    public constructor() {
        const menuViewElement: HTMLElement = document.querySelector("#menuView") as HTMLElement;
        this.menuController = new MenuController(menuViewElement);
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
            this.menuController.bindLogout();
            this.bindToggleMenu();

            console.log("Menu succesvol geladen:", menuHTML);
        }
        catch (error) {
            console.error("Fout bij het renderen van het menu:", error);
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

document.addEventListener("DOMContentLoaded", async () => {
    const menuController: MenuController = new MenuController(document.querySelector("#menuView") as HTMLElement);
    await menuController.getMenuHTML().then(async menuHTML => { // Voeg 'async' toe hier om ook te wachten op PlaceProfilePicture
        const menuContainer: Element | null = document.querySelector("#menuContainer");
        if (menuContainer) {
            menuContainer.innerHTML = menuHTML;
        }
        await menuController.PlaceProfilePicture(); // Wacht hier nu op de Promise
    }).catch((error: unknown) => {
        if (error instanceof Error) {
            console.error("Er is een fout opgetreden bij het laden van het menu:", error.message);
        }

        else {
            console.error("Er is een onbekende fout opgetreden bij het laden van het menu.");
        }
    });
});
