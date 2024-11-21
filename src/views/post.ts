import { PostController } from "../controllers/PostController";
import "../hicConfig";
const view: HTMLElement = document.querySelector("#postgegevens") as HTMLElement;

document.getElementById("postknopje")?.addEventListener("click", async () => {
    const postController: PostController = new PostController(view);
    await postController.onClickPost();
});

const textarea: HTMLElement = document.getElementById("comment");

textarea.addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = this.scrollHeight + "px";
});

const textarea1: HTMLElement = document.getElementById("titel");

textarea1.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
    }
});
