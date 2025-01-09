import "../hicConfig";
import { Post } from "../models/Post";
import { PostplaceController } from "./PostplaceController"; // Importeer de PostplaceController

export class CommentfilterController {
    public view: HTMLElement;
    public post: Post;
    private postplaceController: PostplaceController; // Voeg een instantie van PostplaceController toe

    public constructor(view: HTMLElement, postView: HTMLElement) {
        this.view = view;
        this.post = new Post("", 0, "", "", "", "", 0);
        this.postplaceController = new PostplaceController(postView); // Initialiseer de PostplaceController
    }

    private async LoadOriginalPosts(): Promise<void> {
        const postContainer: HTMLElement | null = document.querySelector("#postplace");
        if (postContainer) {
            postContainer.innerHTML = ""; // Leeg de container
        }

        await this.postplaceController.postplacer("", 0, "", "", 0);
    }

    public async FilterPosts(): Promise<void> {
        const isCommentFilterChecked: boolean = (document.getElementById("commentfiltercheckbox") as HTMLInputElement).checked;

        if (isCommentFilterChecked) {
            // Haal de posts met comments op
            const postDetails: {
                post_id: number;
                username: string;
                user_id: number;
                title: string;
                created_at: string;
                commentCount: number;
            }[] = await this.post.filtercommentPost();
            const filteredPostDetails: {
                post_id: number;
                username: string;
                user_id: number;
                title: string;
                created_at: string;
                commentCount: number;
            }[] = postDetails.filter(post => post.commentCount > 0);

            if (filteredPostDetails.length > 0) {
                await this.DisplayFilteredPosts(filteredPostDetails);
            }

            else {
                console.log("Geen posts met reacties gevonden.");
            }
        }

        else {
            // Laad de originele posts wanneer de checkbox wordt uitgeschakeld
            await this.LoadOriginalPosts();
        }
    }

    public DisplayFilteredPosts(posts: Array<{ post_id: number; username: string; title: string; created_at: string; commentCount: number }>): Promise<void> {
        // Selecteer de juiste container
        const postContainer: HTMLElement | null = document.querySelector("#postplace");

        if (!postContainer) {
            console.error("Container met ID 'postplace' niet gevonden.");
            return Promise.resolve(); // Retourneer een lege belofte
        }

        // Maak de container leeg om dubbele weergave te voorkomen
        postContainer.innerHTML = "";

        // Voeg de gefilterde posts toe aan de container
        posts.forEach(Post => {
            const postDiv: HTMLDivElement = document.createElement("div");
            postDiv.classList.add("post");
            postDiv.setAttribute("data-post-id", Post.post_id.toString());

            postDiv.innerHTML = `
                <div class="top-row">
                    <p id="gebruikersnaam">${Post.username}</p>
                    <p id="datum">${Post.created_at}</p>
                </div>
                <p id="titel">${Post.title}</p>
                <p id="commentteller">Aantal comments: ${Post.commentCount}</p>
            `;

            postContainer.appendChild(postDiv);

            postDiv.addEventListener("click", () => {
                const postId: string | null = postDiv.getAttribute("data-post-id");
                if (postId) {
                    sessionStorage.setItem("post_id", postId);
                    window.location.href = "detailpagina.html";
                }
            });
        });

        return Promise.resolve();
    }
}
