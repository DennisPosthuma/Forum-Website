import { Comment } from "../models/Comment";

export class CommentController {
    public view: HTMLElement;
    public comment: Comment;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.comment = new Comment("", "", "", 0);
    }

    private GetInputdata(): { content: string } {
        const content: string = (this.view.querySelector("#comment") as HTMLInputElement).value;
        return { content };
    }

    public async onClickComment(): Promise<void> {
        const username: string | null = sessionStorage.getItem("username");
        const postIdString: string | null = sessionStorage.getItem("post_id");
        const post_id: number = postIdString ? parseInt(postIdString) : 0;
        const { content } = this.GetInputdata();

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

        // Controleer of de gebruiker is ingelogd
        if (!username) {
            alert("Je moet inloggen");
            return;
        }

        // Controleer of beide invoervelden zijn ingevuld
        if (!content) {
            alert("Niet allebei de invoervelden zijn ingevoerd");
            return;
        }

        const newComment: Comment = new Comment(username, content, created_at, post_id);

        // Geeft een succesbericht of een redirect met een alert om het opnieuw te maken
        const success: boolean = await this.comment.createComment(newComment.username, newComment.content, newComment.created_at, newComment.post_id);
        if (success) {
            console.log("comment maken succesvol.");
            alert("De comment is gemaakt");
        }
        else {
            console.log("Er is een fout opgetreden bij de registratie.");
            alert("Er bestaat al een account met dit e-mailadres. Probeer het opnieuw.");
        }
        await this.getTotalComments();
    }

    public async getTotalComments(): Promise<number> {
        const postIdString: string | null = sessionStorage.getItem("post_id");
        const post_id: number = postIdString ? parseInt(postIdString) : 0;
        const totalComments: number = await this.comment.getTotalComments(post_id);
        return totalComments;
    }
};
