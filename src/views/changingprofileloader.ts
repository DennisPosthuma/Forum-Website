import { ProfilepagechangingloaderController } from "../controllers/ChangingprofileloaderController";

document.addEventListener("DOMContentLoaded", () => {
    const navbarElement: HTMLElement | null = document.querySelector("#wijzingvangegevens");
    if (navbarElement) {
        const profilepagechangingController: ProfilepagechangingloaderController = new ProfilepagechangingloaderController(navbarElement);
        profilepagechangingController.loadProfiledata().catch((error: unknown) => console.error(error));
    }
});
