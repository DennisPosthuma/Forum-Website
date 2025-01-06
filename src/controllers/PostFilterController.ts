import "../hicConfig";
import { Post } from "../models/Post";
import { User } from "../models/User";
import { PostplaceController } from "./PostplaceController"; // Importeer de PostplaceController

export class PostfilterController {
    public view: HTMLElement;
    public post: Post;
    public user: User;
    private postplaceController: PostplaceController; // Voeg een instantie van PostplaceController toe

    public constructor(view: HTMLElement, postView: HTMLElement) {
        this.view = view;
        this.post = new Post("", 0, "", "", "", "", 0);
        this.user = new User("", "", "", "", "", "", "");
        this.postplaceController = new PostplaceController(postView); // Initialiseer de PostplaceController
    }

    public GetInputdata(): { expertise: string } {
        const expertise: string = (this.view.querySelector("#searchbar") as HTMLInputElement).value;
        console.log(expertise);
        return { expertise };
    }

    private async LoadOriginalPosts(): Promise<void> {
        // Maak de container voor posts leeg
        const postContainer: HTMLElement | null = document.querySelector("#postplace");
        if (postContainer) {
            while (postContainer.firstChild) {
                postContainer.removeChild(postContainer.firstChild);
            }
        }

        const filterContainer: HTMLElement | null = document.querySelector("#postplace");
        if (filterContainer) {
            filterContainer.innerHTML = "";
        }

        await this.postplaceController.postplacer("", 0, "", "", 0);
    }

    public async FilterPosts(): Promise<void> {
        // Stel een nieuwe timer in die de zoekfunctie pas uitvoert na 300ms inactiviteit
        const expertisefilterinfo: { expertise: string } = this.GetInputdata();

        // Controleer of de zoekbalk leeg is
        if (expertisefilterinfo.expertise.trim() === "") {
            console.log("De zoekbalk is leeg.");
            // Herlaad de originele posts via de PostplaceController
            await this.LoadOriginalPosts();
            return;
        }

        const userDetails: {
            user_id: number;
            profilepicture: string;
            username: string;
            email: string;
            birthdate: string;
            expertise: string;
            years_experience: string;
        }[] = await this.user.getUserExpertise(expertisefilterinfo.expertise);

        if (userDetails.length > 0) {
            const user_ids: number[] = userDetails.map(user => user.user_id);
            const postDetails: {
                post_id: number;
                username: string;
                user_id: number;
                title: string;
                created_at: string;
                commentCount: number;
            }[] = await this.post.filterPost(user_ids);

            await this.DisplayFilteredPosts(postDetails);
        }

        else {
            console.log("Geen gebruikers gevonden voor de opgegeven expertise.");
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
