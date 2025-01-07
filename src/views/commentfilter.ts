import { CommentfilterController } from "../controllers/CommentFilterController";
import "../hicConfig";

// Haal de zoekcontainer (view) op
const postView: HTMLElement = document.querySelector("#postplace") as HTMLElement;
const view: HTMLElement = document.querySelector("#commentfiltercheckbox") as HTMLElement;

// Voeg de eventlistener toe voor het 'input' event op de zoekbalk
document.getElementById("commentfiltercheckbox")?.addEventListener("change", async () => {
    const commentfilterController: CommentfilterController = new CommentfilterController(view, postView);
    await commentfilterController.FilterPosts();
});
