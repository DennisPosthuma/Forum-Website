import { ProfiledataController } from "../controllers/ProfiledataController";

document.addEventListener("DOMContentLoaded", () => {
    const navbarElement: HTMLElement | null = document.querySelector(".profiledata");
    if (navbarElement) {
        const profiledataController: ProfiledataController = new ProfiledataController(navbarElement);
        profiledataController.manageProfiledata().catch((error: unknown) => console.error(error));
    }
});
