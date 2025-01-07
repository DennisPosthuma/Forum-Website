import { PostfilterController } from "../controllers/ExpertiseFilterController";
import "../hicConfig";

// Haal de zoekcontainer (view) op
const view: HTMLElement = document.querySelector(".search-container") as HTMLElement;
const postView: HTMLElement = document.querySelector("#postplace") as HTMLElement;

// Voeg de eventlistener toe voor het 'input' event op de zoekbalk
document.getElementById("searchbar")?.addEventListener("input", async () => {
    const postfilterController: PostfilterController = new PostfilterController(view, postView);
    await postfilterController.FilterPosts();
});
