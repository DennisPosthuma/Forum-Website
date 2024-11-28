import { PostplaceController } from "../controllers/ProfilepageController";
import "../hicConfig";
const view: HTMLElement = document.querySelector("#postplace") as HTMLElement;

document.addEventListener("DOMContentLoaded", async () => {
    const postplaceController: PostplaceController = new PostplaceController(view);
    await postplaceController.postplacer();
});
