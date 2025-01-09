import "../hicConfig";
import { Comment } from "../models/Comment";
import { Post } from "../models/Post";

export class PostplaceController {
    public view: HTMLElement;
    public comment: Comment;
    public postje: Post;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.comment = new Comment("", 0, "", "", "", 0); // Lege constructor, je kunt deze later aanpassen
        this.postje = new Post("", 0, "", "", "", "");
    }

    public async postplacer(username: string, user_id: number, title: string, created_at: string, commentCount: number): Promise<void> {
        try {
            const success: { post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number }[] | string = await this.postje.placePost(username, user_id, title, created_at, commentCount);

            console.log(success);

            const userid: string | null = sessionStorage.getItem("user_id");

            const storedUserId: number = Number(userid);
            console.log("Dit is het", storedUserId);

            if (Array.isArray(success)) { // Controleer of 'success' een array is
                success.forEach(post => {
                    const Post: { post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number } = post as { post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number };

                    // Maak een nieuwe div aan voor elke post
                    if (Post.user_id === storedUserId) {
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
                        <p id="commentaantalgetal">Aantal comments: ${Post.commentCount}</p>
                        `;

                        // Voeg de postDiv toe aan de view
                        this.view.appendChild(postDiv);

                        // Voeg de event listener toe voor klik
                        postDiv.addEventListener("click", () => {
                            const postId: string | null = postDiv.getAttribute("data-post-id");
                            if (postId) {
                                sessionStorage.setItem("post_id", postId);
                                window.location.href = "detailpagina.html";
                            }
                        });
                    }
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
}
