import { PostfilterController } from "../controllers/PostFilterController";
import "../hicConfig";

// Haal de zoekcontainer (view) op
const view: HTMLElement = document.querySelector(".search-container") as HTMLElement;

// Voeg de eventlistener toe voor het 'input' event op de zoekbalk
document.getElementById("searchbar")?.addEventListener("input", async () => {
    const postfilterController: PostfilterController = new PostfilterController(view);
    await postfilterController.FilterPosts();
});
