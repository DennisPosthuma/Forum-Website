import { Post } from "../models/Post";

export class PostController {
    public view: HTMLElement;
    public post: Post;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.post = new Post("", 0, "", "", "", "");
    }

    private GetInputdata(): { title: string; content: string; codesnippet: string } {
        const title: string = (this.view.querySelector("#titelneerzetten") as HTMLInputElement).value;
        const content: string = (this.view.querySelector("#toelichting") as HTMLInputElement).value;
        const codesnippet: string = (this.view.querySelector("#code-snippet") as HTMLInputElement).value;
        return { title, content, codesnippet };
    }

    private showModal(message: string, onConfirm: () => void = () => {}): void {
        const dialog: HTMLDialogElement = document.createElement("dialog");
        dialog.innerHTML = `
            <div class="modal-header">
                <span class="modal-title">Melding</span>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <p>${message}</p>
            </div>
            <div class="modal-footer">
                <button class="modal-button confirm">OK</button>
            </div>
        `;

        document.body.appendChild(dialog);

        const closeModal: () => void = (): void => {
            dialog.close();
            dialog.remove();
        };

        dialog.querySelector(".modal-close")?.addEventListener("click", closeModal);
        dialog.querySelector(".confirm")?.addEventListener("click", () => {
            closeModal();
            onConfirm();
        });

        dialog.showModal();
    }

    public async onClickPost(): Promise<void> {
        const username: string | null = sessionStorage.getItem("username");
        const idgebruiker: string = sessionStorage.getItem("user_id") ?? "";
        console.log("Dit is de id: ", idgebruiker);

        // Zet de waarde om naar een getal
        const user_id: number = Number(idgebruiker);
        console.log(user_id);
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
            this.showModal("Je moet inloggen");
            return;
        }

        // Controleer of beide invoervelden zijn ingevuld
        if (!title || !content) {
            this.showModal("Niet allebei de invoervelden zijn ingevoerd");
            return;
        }

        const newPost: Post = new Post(username, user_id, title, content, codesnippet, created_at, 0);

        // Geeft een succesbericht of een redirect met een alert om het opnieuw te maken
        const success: number | boolean = await this.post.createPost(newPost.username, newPost.user_id, newPost.title, newPost.content, newPost.codesnippet, newPost.created_at, newPost.commentCount);
        if (success) {
            console.log("Post maken succesvol.");
            this.showModal("De post is gemaakt.", () => {
                window.location.href = "index.html";
            });
        }

        else {
            console.log("Er is een fout opgetreden bij het maken van de Post.");
            this.showModal("Er is een fout opgetreden bij het maken van een post. Probeer het opnieuw.");
        }
    }
}
