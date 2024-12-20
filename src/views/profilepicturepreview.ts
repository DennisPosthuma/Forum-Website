import { ProfilepicturePreviewController } from "../controllers/profi"; // Zorg ervoor dat de juiste controller wordt geïmporteerd
import "../hicConfig";

// Zorg ervoor dat je het juiste element selecteert
const view: HTMLElement = document.querySelector("#view") as HTMLElement;

document.addEventListener("DOMContentLoaded", async () => {
    const profilepicturePreviewController: ProfilepicturePreviewController = new ProfilepicturePreviewController(view);

    // Roep de methode aan die de preview van het plaatje zal laden
    await profilepicturePreviewController.PreviewProfilepicture();
});
