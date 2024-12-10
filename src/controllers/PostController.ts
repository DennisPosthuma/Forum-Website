import { Post } from "../models/Post";

export class PostController {
    public view: HTMLElement;
    public post: Post;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.post = new Post("", "", "", "", "", 0);
    }

    private GetInputdata(): { title: string; content: string; codesnippet: string } {
        const title: string = (this.view.querySelector("#titelneerzetten") as HTMLInputElement).value;
        const content: string = (this.view.querySelector("#toelichting") as HTMLInputElement).value;
        const codesnippet: string = (this.view.querySelector("#code-snippet") as HTMLInputElement).value;
        return { title, content, codesnippet };
    }

    public async onClickPost(): Promise<void> {
        const username: string | null = sessionStorage.getItem("username");
        const { title, content, codesnippet } = this.GetInputdata();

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
        if (!title || !content) {
            alert("Niet allebei de invoervelden zijn ingevoerd");
            return;
        }

        const newPost: Post = new Post(username, title, content, codesnippet, created_at, 0);

        // Geeft een succesbericht of een redirect met een alert om het opnieuw te maken
        const success: boolean = await this.post.createPost(newPost.username, newPost.title, newPost.content, newPost.codesnippet, newPost.created_at, newPost.commentCount);
        if (success) {
            console.log("Post maken succesvol.");
            alert("De post is gemaakt");
        }

        else {
            console.log("Er is een fout opgetreden bij de registratie.");
            alert("Er bestaat al een account met dit e-mailadres. Probeer het opnieuw.");
        }
    }
};
