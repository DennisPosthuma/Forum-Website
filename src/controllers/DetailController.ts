import "../hicConfig";
import { Post } from "../models/Post";

export class DetailController {
    public view: HTMLElement;
    public post: Post;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.post = new Post("", 0, "", "", "", ""); // Here we still initialize with default values
    }

    public async placepostdetails(): Promise<void> {
        try {
            const postId: string | null = sessionStorage.getItem("post_id");

            if (!postId) {
                console.error("Geen post_id gevonden in sessionStorage.");
                return;
            }

            // Haal de postdetails op met postId
            const postDetails: {
                username: string;
                user_id: number;
                title: string;
                content: string;
                codesnippet: string;
                created_at: string;
                commentCount: number;
            }[] = await this.post.detailpageplace(Number(postId));

            // Controleer of postDetails niet leeg is en pak het eerste object
            if (postDetails.length > 0) {
                const post: {
                    username: string;
                    user_id: number;
                    title: string;
                    content: string;
                    codesnippet: string;
                    created_at: string;
                    commentCount: number;
                } = postDetails[0]; // Extract the first post detail
                console.log("Postdetails:", post);

                // Update HTML elementen
                const titeltje: HTMLElement | null = document.getElementById("titel");
                if (titeltje) titeltje.innerText = post.title;

                const contentplaatsen: HTMLElement | null = document.getElementById("content");
                if (contentplaatsen) contentplaatsen.innerText = post.content;

                const datumpje: HTMLElement | null = document.getElementById("datum");
                if (datumpje) datumpje.innerText = post.created_at;

                const gebruikersnaampje: HTMLElement | null = document.getElementById("naam");
                if (gebruikersnaampje) {
                    console.log("Dit is de gebruikersnaam", post.username);
                    gebruikersnaampje.innerText = post.username;
                }

                const codetextje: HTMLElement | null = document.getElementById("code-snippet");
                if (codetextje) codetextje.innerText = post.codesnippet;

                const commentcounter: HTMLElement | null = document.getElementById("commentaantalgetal");
                if (commentcounter) {
                    console.log("Setting comment count to: ", post.commentCount);
                    commentcounter.textContent = post.commentCount.toString();
                }
            }
        }

        catch (error) {
            console.error("Fout bij het ophalen van de postdetails:", error);
        }
    }
}
