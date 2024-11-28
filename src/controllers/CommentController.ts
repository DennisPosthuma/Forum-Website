import { Comment } from "../models/Comment";

export class CommentController {
    public view: HTMLElement;
    public comment: Comment;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.comment = new Comment("", "", "", 0);
    }

    // Functie om invoervelden te lezen
    private GetInputdata(): { content: string } {
        const content: string = (this.view.querySelector("#comment") as HTMLInputElement).value;
        return { content };
    }

    // Functie om een nieuwe comment te maken
    public async onClickComment(): Promise<void> {
        try {
            const { content } = this.GetInputdata();

            if (!content) {
                alert("Het tekstveld is leeg. Vul een comment in.");
                return;
            }

            const username: string | null = sessionStorage.getItem("username");
            const postIdString: string | null = sessionStorage.getItem("post_id");
            const post_id: number = postIdString ? parseInt(postIdString) : 0;

            const timestamp: Date = new Date();
            const created_at: string = timestamp.toLocaleString("nl-NL", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
                timeZone: "Europe/Amsterdam",
            }).replace(",", ":");

            if (!username) {
                alert("Je moet ingelogd zijn om te kunnen commenten.");
                return;
            }

            // Bevestiging van de gebruiker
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
            alert("Er is een onverwachte fout opgetreden. Controleer de console voor meer details.");
        }
    }

    // Functie om alle comments voor een post op te halen en weer te geven
    public async displayComments(): Promise<void> {
        const postIdString: string | null = sessionStorage.getItem("post_id");
        const post_id: number = postIdString ? parseInt(postIdString) : 0;

        // Ophalen van alle comments
        const comments: Array<{ username: string; content: string; created_at: string }> = await this.comment.getAllComments(post_id);

        // Selecteer het element waar de comments getoond moeten worden
        const commentsContainer: HTMLElement | null = this.view.querySelector("#comments-container");
        if (!commentsContainer) {
            console.error("Container voor comments niet gevonden.");
            return;
        }

        // Maak de container leeg
        commentsContainer.innerHTML = "";

        // Voeg elke comment toe aan de container
        comments.forEach(comment => {
            const commentElement: HTMLDivElement = document.createElement("div");
            commentElement.classList.add("comment");

            commentElement.innerHTML = `
                <div class="comment-header">
                    <span class="comment-username">${comment.username}</span>
                    <span class="comment-timestamp">${comment.created_at}</span>
                </div>
                <div class="comment-content">${comment.content}</div>
            `;

            commentsContainer.appendChild(commentElement);
        });

        if (comments.length === 0) {
            commentsContainer.innerHTML = "<p>Geen comments beschikbaar.</p>";
        }

        // Haal het aantal comments op en werk het bij in de HTML
        const totalComments: number = await this.getTotalComments();
        const commentTellerElement: HTMLElement | null = document.getElementById("commentteller");
        if (commentTellerElement) {
            commentTellerElement.textContent = `Aantal comments: ${totalComments}`;
        }
    }

    // Functie om het totaal aantal comments op te halen
    public async getTotalComments(): Promise<number> {
        const postIdString: string | null = sessionStorage.getItem("post_id");
        const post_id: number = postIdString ? parseInt(postIdString) : 0;
        const totalComments: number = await this.comment.getTotalComments(post_id);
        return totalComments;
    }
}
