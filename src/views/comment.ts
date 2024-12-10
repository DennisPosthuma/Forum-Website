import { CommentController } from "../controllers/CommentController";

document.addEventListener("DOMContentLoaded", () => {
    const view: HTMLElement = document.getElementById("postgegevens") as HTMLElement;
    const commentController: CommentController = new CommentController(view);

    // Laad de bestaande comments
    commentController.displayComments()
        .then(() => {
            console.log("Comments successvol gedladen.");
        })
        .catch((error: unknown) => {
            console.error("Error loading comments:", error);
            alert("An error occurred while loading the comments.");
        });

    // Koppel de knop voor het toevoegen van een comment
    const commentBtn: HTMLElement | null = document.getElementById("comment-btn");
    if (commentBtn) {
        commentBtn.addEventListener("click", () => commentController.onClickComment());
    }

    // Laad de bestaande comments
    const showLoading: () => void = () => {
        document.body.classList.add("loading");
    };
    const hideLoading: () => void = () => {
        document.body.classList.remove("loading");
    };

    showLoading();
    commentController.displayComments()
        .then(() => hideLoading())
        .catch((error: unknown) => {
            hideLoading();
            console.error("Fout bij het laden van comments:", error);
            alert("Er is een fout opgetreden bij het ophalen van de comments.");
        });

    // Koppel de knop voor het toevoegen van een comment
    const addCommentBtn: HTMLButtonElement = document.getElementById("add-comment-btn") as HTMLButtonElement;

    addCommentBtn.addEventListener("click", () => {
        commentController.onClickComment()
            .then(() => {
                console.log("Comment succesvol toegevoegd.");
            })
            .catch((error: unknown) => {
                console.error("Fout bij het toevoegen van een comment:", error);
                alert("Er is een fout opgetreden bij het toevoegen van de comment.");
            });
    });
});
