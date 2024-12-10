import { DetailController } from "../controllers/DetailController";
import "../hicConfig";
const view: HTMLElement = document.querySelector("#postgegevens") as HTMLElement;

document.addEventListener("DOMContentLoaded", () => {
    const detailController: DetailController = new DetailController(view);
    detailController.placepostdetails().catch((error: unknown) => console.error(error));
});

const textarea: HTMLElement | null = document.getElementById("comment");

if (textarea) {
    textarea.addEventListener("input", function () {
        this.style.height = "auto";
        this.style.height = this.scrollHeight.toString() + "px";
    });
}
