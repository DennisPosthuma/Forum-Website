import "../hicConfig";
import { User } from "../models/User";
import { Post } from "../models/Post";
import { Comment } from "../models/Comment";

export class PostplaceController {
    public view: HTMLElement;
    public postje: Post;
    public comment: Comment;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.postje = new Post("", 0, "", "", "", "", 0);
        this.comment = new Comment("", 0, "", "", "", 0);

        // Voeg event listener toe aan de delete-knop
        const deleteButton: HTMLElement | null = document.querySelector("#delete-account-button");
        if (deleteButton) {
            deleteButton.addEventListener("click", this.showDeleteConfirmation.bind(this));
        }
    }

    public async postplacer(username: string, user_id: number, title: string, created_at: string, commentCount: number): Promise<void> {
        try {
            const success: Array<{ post_id: number; username: string; title: string; created_at: string; commentCount: number }> = await this.postje.placePost(username, user_id, title, created_at, commentCount);

            console.log(success);

            if (Array.isArray(success)) { // Controleer of 'success' een array is
                success.forEach(async post => {
                    const Post: { post_id: number; username: string; title: string; created_at: string; commentCount: number } = post as { post_id: number; username: string; title: string; created_at: string; commentCount: number };

                    // Maak een nieuwe div aan voor elke post
                    const postDiv: HTMLDivElement = document.createElement("div");
                    postDiv.classList.add("post");
                    postDiv.setAttribute("data-post-id", Post.post_id.toString());

                    // Voeg de basis HTML voor de post toe
                    postDiv.innerHTML = `
                            <div class="top-row">
                                <p id="gebruikersnaam">${Post.username}</p>
                                <p id="datum">${(Post.created_at)}</p>
                            </div>
                            <p id="titel">${Post.title}</p>
                            <p id="commentteller">Aantal comments: ${Post.commentCount}</p>
                        `;

                    // Voeg de postDiv toe aan de view
                    this.view.appendChild(postDiv);

                    const totalComments: number = await Comment.getTotalComments(Post.post_id);

                    // Zoek het element voor het aantal comments en werk het bij
                    const commentTellerElement: HTMLElement | null = postDiv.querySelector("#commentteller");
                    if (commentTellerElement) {
                        commentTellerElement.textContent = `Aantal comments: ${totalComments}`;
                    }

                    // Voeg de event listener toe voor klik
                    postDiv.addEventListener("click", () => {
                        const postId: string | null = postDiv.getAttribute("data-post-id");
                        if (postId) {
                            sessionStorage.setItem("post_id", postId);
                            window.location.href = "detailpagina.html";
                        }
                    });
                });
            }

            else {
                console.error("De returned data is geen array:", success);
            }
        }
        catch (error) {
            console.log("Er is een fout opgetreden bij het registreren:", error);
        }
    }

    // Functie om de bevestigingsmodal te tonen
    private showDeleteConfirmation(): void {
        const dialog: HTMLDialogElement = document.createElement("dialog");
        dialog.innerHTML = `
            <div class="modal-header">
                <span class="modal-title">Bevestiging</span>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <p>Weet je zeker dat je je account wilt verwijderen? Dit kan niet ongedaan worden gemaakt.</p>
            </div>
            <div class="modal-footer">
                <button class="modal-button confirm">Ja, verwijder mijn account</button>
                <button class="modal-button cancel">Annuleer</button>
            </div>
        `;
        document.body.appendChild(dialog);

        const closeModal: () => void = () => {
            dialog.close();
            dialog.remove();
        };

        dialog.querySelector(".modal-close")?.addEventListener("click", closeModal);

        // Wanneer de gebruiker bevestigt, wordt de deleteUserById functie aangeroepen
        dialog.querySelector(".confirm")?.addEventListener("click", async () => {
            const userId: number = parseInt(sessionStorage.getItem("user_id") ?? "");
            console.log("Gebruiker ID voor verwijderen:", userId);
            if (userId) {
                try {
                    // Verwijder de gebruiker
                    await User.deleteUserById(userId);

                    // Wis de session storage
                    sessionStorage.clear();

                    // Redirect naar de homepage
                    window.location.href = "index.html";

                    closeModal();
                }
                catch (error) {
                    console.error("Er is een fout opgetreden bij het verwijderen van de gebruiker.", error);
                }
            }
            else {
                console.error("Geen gebruikers-ID gevonden.");
            }
        });

        // Annuleer de actie wanneer op "Annuleer" wordt gedrukt
        dialog.querySelector(".cancel")?.addEventListener("click", closeModal);

        dialog.showModal();
    }
}
