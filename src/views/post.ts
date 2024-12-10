import { PostController } from "../controllers/PostController";
import "../hicConfig";
const view: HTMLElement = document.querySelector("#postgegevens") as HTMLElement;

document.getElementById("postknopje")?.addEventListener("click", async () => {
    const postController: PostController = new PostController(view);
    await postController.onClickPost();
});

const textarea: HTMLElement | null = document.getElementById("toelichting");

if (textarea) {
    textarea.addEventListener("input", function () {
        this.style.height = "auto";
        this.style.height = this.scrollHeight.toString() + "px";
    });
}

const textcodesnippet: HTMLElement | null = document.getElementById("code-snippet");

if (textcodesnippet) {
    textcodesnippet.addEventListener("input", function () {
        this.style.height = "auto";
        this.style.height = this.scrollHeight.toString() + "px";
    });
}

const textarea1: HTMLElement | null = document.getElementById("titel");

if (textarea1) {
    textarea1.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
        }
    });
}
