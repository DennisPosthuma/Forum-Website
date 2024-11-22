import { DetailpagelinkController } from "../controllers/DetailpageController";
import "../hicConfig";
const view: HTMLElement = document.querySelector("postplace") as HTMLElement;

document.getElementById("top_row")?.addEventListener("click", () => {
    const linkController: DetailpagelinkController = new DetailpagelinkController(view);
    linkController.onClickLink();
});
