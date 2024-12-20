import { PostfilterController } from "../controllers/PostFilterController";
import "../hicConfig";
const view: HTMLElement = document.querySelector(".search-container") as HTMLElement;

document.getElementById("zoeken")?.addEventListener("click", async () => {
    const postfilterController: PostfilterController = new PostfilterController(view);
    await postfilterController.FilterPosts();
});
