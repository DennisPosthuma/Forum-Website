import { NavbarController } from "../controllers/NavController";

document.addEventListener("DOMContentLoaded", () => {
    const navbarElement: HTMLElement | null = document.querySelector(".navbar");
    if (navbarElement) {
        const navbarController: NavbarController = new NavbarController(navbarElement);
        navbarController.manageNavbar();
    }
});
