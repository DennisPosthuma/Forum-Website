import { Comment } from "../models/Comment";

export class CommentController {
    public view: HTMLElement;
    public comment: Comment;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.comment = new Comment("", "", "", 0);
    }

    private getPostId(): number {
        const postIdString: string | null = sessionStorage.getItem("post_id");
        return postIdString ? parseInt(postIdString) : 0;
    }

    private GetInputdata(): { content: string } {
        const content: string = (this.view.querySelector("#comment") as HTMLInputElement).value;
        return { content };
    }

    public async onClickComment(): Promise<void> {
        try {
            const { content } = this.GetInputdata();

            if (!content) {
                alert("Het tekstveld is leeg. Vul een comment in.");
                return;
            }

            const username: string | null = sessionStorage.getItem("username");
            const post_id: number = this.getPostId();
            const created_at: string = Comment.generateTimestamp();

            if (!username) {
                alert("Je moet ingelogd zijn om te kunnen commenten.");
                return;
            }

            const confirmation: boolean = window.confirm("Weet je zeker dat je deze comment wilt plaatsen?");
            if (!confirmation) {
                return;
            }

            const newComment: Comment = new Comment(username, content, created_at, post_id);
            const success: boolean = await this.comment.createComment(
                newComment.username,
                newComment.content,
                newComment.created_at,
                newComment.post_id
            );

            if (success) {
                alert("De comment is succesvol toegevoegd.");
                await this.displayComments();
            }
            else {
                alert("Er is een fout opgetreden bij het toevoegen van de comment.");
            }
        }
        catch (error) {
            console.error("Fout bij het toevoegen van een comment:", error);
            alert("Er is een onverwachte fout opgetreden.");
        }
    }

    public async displayComments(): Promise<void> {
        const post_id: number = this.getPostId();
        const username: string | null = sessionStorage.getItem("username");

        const commentsData: { username: string; content: string; created_at: string; comment_id: number; last_edited_at: string | null }[] = await this.comment.getAllComments(post_id);
        const comments: Comment[] = commentsData.map(data => new Comment(data.username, data.content, data.created_at, post_id, data.comment_id, data.last_edited_at));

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
                    <span class="comment-timestamp">${comment.created_at}</span>
                     ${comment.last_edited_at ? `<span class="comment-edited">Bewerkt op: ${comment.last_edited_at}</span>` : ""}
                <div class="button-group">
                    ${username && comment.username === username ? `<button class="edit-comment-btn" data-comment-id="${comment.comment_id}">Bewerk</button>` : ""}
                     ${username && comment.username === username ? `<button class="delete-comment-btn" data-comment-id="${comment.comment_id}">Verwijder</button>` : ""}
                 </div>
            </div>
            <div class="comment-content">${comment.content}</div>
            `;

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

        if (comments.length === 0) {
            commentsContainer.innerHTML = "<p>Geen comments beschikbaar.</p>";
        }
    }

    public async onClickEditComment(event: Event, comment_id: number): Promise<void> {
        try {
            const username: string | null = sessionStorage.getItem("username");
            const comment: Comment | null = await this.comment.getCommentById(comment_id);

            if (!comment || comment.username !== username) {
                alert("Je kunt alleen je eigen comment bewerken.");
                return;
            }

            const commentContentElement: HTMLElement | null = (event.target && (event.target as HTMLElement).closest(".comment")?.querySelector(".comment-content")) || null;
            if (!commentContentElement) return;

            const content: string = prompt("Bewerk je comment:", commentContentElement.textContent || "") || "";
            if (content === "") {
                alert("Comment kan niet leeg zijn.");
                return;
            }

            const last_edited_at: string = Comment.generateTimestamp();

            const success: boolean = await this.comment.updateComment(comment_id, content, last_edited_at);

            if (success) {
                alert("De comment is succesvol bewerkt.");
                await this.displayComments();
            }
            else {
                alert("Er is een fout opgetreden bij het bewerken van de comment.");
            }
        }
        catch (error) {
            console.error("Fout bij het bewerken van de comment:", error);
            alert("Er is een onverwachte fout opgetreden.");
        }
    }

    public async onClickDeleteComment(_event: MouseEvent, comment_id: number): Promise<void> {
        try {
            const username: string | null = sessionStorage.getItem("username");
            const comment: Comment | null = await this.comment.getCommentById(comment_id);

            if (!comment || comment.username !== username) {
                alert("Je kunt alleen je eigen comment verwijderen.");
                return;
            }

            const confirmation: boolean = window.confirm("Weet je zeker dat je deze comment wilt verwijderen?");
            if (!confirmation) {
                return;
            }

            const success: boolean = await this.comment.deleteComment(comment_id);

            if (success) {
                alert("De comment is succesvol verwijderd.");
                await this.displayComments();
            }
            else {
                alert("Er is een fout opgetreden bij het verwijderen van de comment.");
            }
        }
        catch (error) {
            console.error("Fout bij het verwijderen van de comment:", error);
            alert("Er is een onverwachte fout opgetreden.");
        }
    }
}
