import { Comment } from "../models/Comment";
import { User } from "../models/User";
import { Post } from "../models/Post";

export class CommentController {
    public view: HTMLElement;
    public comment: Comment;
    public user: User;
    public post: Post;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.comment = new Comment("", 0, "", "", "", 0, 0, "");
        this.user = new User("", "", "", "", "", "", "");
        this.post = new Post("", 0, "", "", "", "");
    }

    private showModal(message: string, onConfirm: (inputValue?: string) => void, promptInput: boolean = false): void {
        const dialog: HTMLDialogElement = document.createElement("dialog");
        dialog.innerHTML = `
            <div class="modal-header">
                <span class="modal-title">${promptInput ? "Bewerk Comment" : "Melding"}</span>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <p>${message}</p>
                ${promptInput ? "<textarea id=\"modal-input\" class=\"modal-input\"></textarea>" : ""}
            </div>
            <div class="modal-footer">
                <button class="modal-button confirm">OK</button>
                <button class="modal-button cancel">Annuleren</button>
            </div>
        `;

        document.body.appendChild(dialog);

        const closeModal: () => void = () => {
            dialog.close();
            dialog.remove();
        };

        dialog.querySelector(".modal-close")?.addEventListener("click", closeModal);
        dialog.querySelector(".cancel")?.addEventListener("click", closeModal);
        dialog.querySelector(".confirm")?.addEventListener("click", () => {
            const inputValue: string | undefined = promptInput
                ? (dialog.querySelector("#modal-input") as HTMLTextAreaElement).value
                : undefined;
            closeModal();
            onConfirm(inputValue);
        });

        dialog.showModal();
    }

    private getPostId(): number {
        const postIdString: string | null = sessionStorage.getItem("post_id");
        return postIdString ? parseInt(postIdString) : 0;
    }

    private GetInputdata(): { content: string } {
        const content: string = (this.view.querySelector("#comment") as HTMLInputElement).value;
        return { content };
    }

    public async displayComments(): Promise<void> {
        const post_id: number = this.getPostId();
        const username: string | null = sessionStorage.getItem("username");
        const idgebruiker: string = sessionStorage.getItem("user_id") ?? "";
        console.log("Dit is de id: ", idgebruiker);

        // Zet de waarde om naar een getal
        const user_id: number = Number(idgebruiker);
        console.log(user_id);

        const commentsData: { comment_id: number; username: string; content: string; created_at: string; last_edited_at: string | null; expertise: string; user_id: number; code_snippet: null }[] = await this.comment.getAllComments(post_id);
        const comments: Comment[] = commentsData.map(data => new Comment(data.username, data.user_id, data.expertise, data.content, data.created_at, post_id, data.comment_id, data.code_snippet));

        const commentsContainer: HTMLElement | null = this.view.querySelector("#comments-container");
        if (!commentsContainer) {
            console.error("Container voor comments niet gevonden.");
            return;
        }

        commentsContainer.innerHTML = "";

        comments.forEach(comment => {
            const commentElement: HTMLDivElement = document.createElement("div");
            commentElement.classList.add("comment");

            commentElement.innerHTML = `
                <div class="comment-header">
                    <span class="comment-username">${comment.username}</span>
                    <span class="comment-expertise">${comment.expertise}</span>
                    <span class="comment-timestamp">${comment.created_at}</span>
                    ${comment.last_edited_at ? `<span class="comment-edited">Bewerkt op: ${comment.last_edited_at}</span>` : ""}
                    <div class="button-group">
                        ${username && comment.username === username ? `<button class="edit-comment-btn" data-comment-id="${comment.comment_id}">Bewerk</button>` : ""}
                        ${username && comment.username === username ? `<button class="delete-comment-btn" data-comment-id="${comment.comment_id}">Verwijder</button>` : ""}
                    </div>
                </div>
                <div class="comment-content">${comment.content}</div>
            `;

            // Voeg de code-snippet toe als tekst
            if (comment.code_snippet) {
                const codeSnippetElement: HTMLElement = document.createElement("pre");
                codeSnippetElement.classList.add("code-snippet");
                codeSnippetElement.textContent = typeof comment.code_snippet === "string" ? comment.code_snippet : "";
            }

            commentsContainer.appendChild(commentElement);

            // Voeg event listeners toe voor bewerken en verwijderen
            const editButton: HTMLButtonElement | null = commentElement.querySelector(".edit-comment-btn");
            if (editButton) {
                editButton.addEventListener("click", event => this.onClickEditComment(event, comment.comment_id));
            }

            const deleteButton: HTMLButtonElement | null = commentElement.querySelector(".delete-comment-btn");
            if (deleteButton) {
                deleteButton.addEventListener("click", event => this.onClickDeleteComment(event, comment.comment_id));
            }
        });
    }

    public async onClickComment(): Promise<void> {
        const { content } = this.GetInputdata();
        const codeSnippet: string = (this.view.querySelector("#code-snippet") as HTMLInputElement).value || ""; // Haal code snippet op
        await Promise.resolve();

        if (!content && !codeSnippet) {
            this.showModal("Het tekstveld en de code-snippet zijn beide leeg. Vul een comment of code-snippet in.", () => {});
            return;
        }

        const username: string | null = sessionStorage.getItem("username");
        const post_id: number = this.getPostId();
        const created_at: string = Comment.generateTimestamp();

        const idgebruiker: string = sessionStorage.getItem("user_id") ?? "";
        const user_id: number = Number(idgebruiker);

        const user: User | null = await this.user.getUserById(user_id);

        if (!username) {
            this.showModal("Je moet ingelogd zijn om te kunnen commenten.", () => {});
            return;
        }

        this.showModal("Weet je zeker dat je deze comment wilt plaatsen?", async () => {
            const newComment: Comment = new Comment(username, user_id, user!.expertise, content, created_at, post_id, 0, codeSnippet);
            const success: boolean = await this.comment.createComment(
                newComment.username,
                newComment.user_id,
                newComment.expertise,
                newComment.content,
                newComment.created_at,
                newComment.post_id,
                newComment.code_snippet
            );

            if (success) {
                this.showModal("De comment is succesvol toegevoegd.", async () => {
                    await this.displayComments();
                    await this.comment.getTotalComments(post_id);
                    location.reload();
                });
            }

            else {
                this.showModal("Er is een fout opgetreden bij het toevoegen van de comment.", () => {});
            }
        });
    }

    public async onClickEditComment(_event: MouseEvent, comment_id: number): Promise<void> {
        const username: string | null = sessionStorage.getItem("username");
        const comment: Comment | null = await this.comment.getCommentById(comment_id);

        if (!comment || comment.username !== username) {
            this.showModal("Je kunt alleen je eigen comment bewerken.", () => {});
            return;
        }

        this.showModal("Bewerk je comment:", async inputValue => {
            const content: string = inputValue?.trim() || "";
            if (content === "") {
                this.showModal("Comment kan niet leeg zijn.", () => {});
                return;
            }

            const last_edited_at: string = Comment.generateTimestamp();

            let success: boolean = false;
            try {
                success = await this.comment.updateComment(comment_id, content, last_edited_at);
            }
            catch (error) {
                console.error("Error updating comment:", error);
            }

            if (success) {
                this.showModal("De comment is succesvol bewerkt.", async () => {
                    await this.displayComments();
                });
            }
            else {
                this.showModal("Er is een fout opgetreden bij het bewerken van de comment.", () => {});
            }
        }, true);
    }

    public async onClickDeleteComment(_event: MouseEvent, comment_id: number): Promise<void> {
        const username: string | null = sessionStorage.getItem("username");
        const comment: Comment | null = await this.comment.getCommentById(comment_id);

        if (!comment || comment.username !== username) {
            this.showModal("Je kunt alleen je eigen comment verwijderen.", () => {});
            return;
        }

        this.showModal("Weet je zeker dat je deze comment wilt verwijderen?", async () => {
            const success: boolean = await this.comment.deleteComment(comment_id);

            if (success) {
                this.showModal("De comment is succesvol verwijderd.", async () => {
                    await this.displayComments();
                });
            }
            else {
                this.showModal("Er is een fout opgetreden bij het verwijderen van de comment.", () => {});
            }
        });
    }
}
