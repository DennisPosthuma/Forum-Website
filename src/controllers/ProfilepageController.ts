import "../hicConfig"; 
import { api } from "@hboictcloud/api";
import { Comment } from "../models/Comment";

export class PostplaceController {
    public view: HTMLElement;
    public comment: Comment;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.comment = new Comment("", "", "", 0); // Lege constructor, je kunt deze later aanpassen
    }

    public async postplacer(): Promise<void> {
        try {
            const result: Array<unknown> = await api.queryDatabase("SELECT post_id, username, title, created_at FROM post ORDER BY created_at DESC") as Array<{ post_id: number; username: string; title: string; created_at: string }>;

            console.log(result);

            if (result.length !== 0) {
                // Leeg de view niet meer, maar voeg posts toe zonder innerHTML te resetten
                result.forEach(async (post) => {
                    const Post: { post_id: number; username: string; title: string; created_at: string } = post as { post_id: number; username: string; title: string; created_at: string };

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
                        <p id="commentteller">Aantal comments: 0</p> <!-- Dit wordt later dynamisch ingevuld -->
                    `;

                    // Voeg de postDiv toe aan de view
                    this.view.appendChild(postDiv);

                    // Haal het aantal comments op voor deze post met de comment instantie
                    const success: boolean = await this.comment.getAllComments(Post.username, Post.title, Post.created_at);

                    // Werk de commentteller bij als comments succesvol zijn opgehaald
                    const commentTellerElement: HTMLElement | null = postDiv.querySelector("#commentteller");
                    if (commentTellerElement) {
                        if (success) {
                            // Als er comments zijn, geef dit weer
                            commentTellerElement.textContent = `Aantal comments: gevonden`;
                        }

                        else {
                            // Als er geen comments zijn
                            commentTellerElement.textContent = `Aantal comments: 0`;
                        }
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
        }

        catch (error) {
            console.log("Er is een fout opgetreden bij het registreren:", error);
        }
    }
}
