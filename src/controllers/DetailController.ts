import "../hicConfig";
import { Post } from "../models/Post";

export class DetailController {
    public view: HTMLElement;
    public post: Post;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.post = new Post("", "", "", "", "");
    }

    public async placepostdetails(): Promise<void> {
        try {
            const postId: string | null = sessionStorage.getItem("post_id");

            if (!postId) {
                console.error("Geen post_id gevonden in sessionStorage.");
                return;
            }

            const postDetails = await this.post.detailpageplace(Number(postId));

            if (postDetails.length > 0) {
                const post = postDetails[0]; // Extract the first (and likely only) post detail
                console.log("Postdetails:", post);

                // Update HTML elements
                const titeltje = document.getElementById("titel");
                if (titeltje) titeltje.innerText = post.title;

                const contentplaatsen = document.getElementById("content");
                if (contentplaatsen) contentplaatsen.innerText = post.content;

                const datumpje = document.getElementById("datum");
                if (datumpje) datumpje.innerText = post.created_at;

                const gebruikersnaampje = document.getElementById("naam");
                if (gebruikersnaampje) gebruikersnaampje.innerText = post.username;

                const codetextje = document.getElementById("code-snippet");
                if (codetextje) codetextje.innerText = post.codesnippet;

                const commentcounter = document.getElementById("commentteller");
                if (commentcounter) commentcounter.innerText = post.commentCount.toString();

                console.log("Postdetails:", postDetails);
            }
        }

        catch (error) {
            console.error("Fout bij het ophalen van de postdetails:", error);
        }
    }
}
