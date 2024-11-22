import { CommentController } from "../controllers/CommentController";
import "../hicConfig";
const view: HTMLElement = document.querySelector("#postgegevens") as HTMLElement;

document.getElementById("commentknopje")?.addEventListener("click", async () => {
    const commentController: CommentController = new CommentController(view);
    await commentController.onClickComment();
});

const textarea: HTMLElement = document.getElementById("comment");

textarea.addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = this.scrollHeight + "px";
});
