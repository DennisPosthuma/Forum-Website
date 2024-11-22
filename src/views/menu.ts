import { MenuController } from "../controllers/MenuController";

export class MenuView {
    private menuController: MenuController;

    public constructor() {
        this.menuController = new MenuController();
    }

    public async renderMenu(): Promise<void> {
        const menuContainer: HTMLElement | null = document.getElementById("sidebarMenu");

        if (!menuContainer) {
            console.error("#sidebarMenu element niet gevonden.");
            return;
        }

        try {
            // Haal het menu HTML op en injecteer het
            const menuHTML: string = await this.menuController.getMenuHTML();
            menuContainer.innerHTML = menuHTML;

            // Bind de logout-functionaliteit
            this.menuController.bindLogout();

            console.log("Menu succesvol geladen:", menuHTML);
        }
        catch (error) {
            console.error("Fout bij het renderen van het menu:", error);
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
