import { CommentCountController } from "../controllers/CommentCountController";
import "../hicConfig";

document.addEventListener("DOMContentLoaded", async () => {
    const commentCountController: CommentCountController = new CommentCountController();
    await commentCountController.updateCommentCount();
});
