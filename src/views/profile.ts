import { PostplaceController } from "../controllers/ProfilepageController";
import "../hicConfig";
const view: HTMLElement = document.querySelector("#postplace") as HTMLElement;
document.addEventListener("DOMContentLoaded", async () => {
    const postplaceController: PostplaceController = new PostplaceController(view);

    const username: string = "";
    const user_id: number = 1;
    const title: string = "";
    const created_at: string = new Date().toISOString();
    const commentCount: number = 0;

    await postplaceController.postplacer(username, user_id, title, created_at, commentCount);
});
