import "../hicConfig";
import { api } from "@hboictcloud/api";

export class DetailController {
    protected view: HTMLElement;

    public constructor(view: HTMLElement) {
        this.view = view;
    }

    public async placepostdetails(): Promise<void> {
        try {
            const postId: string | null = sessionStorage.getItem("post_id");

            if (!postId) {
                console.error("Geen post_id gevonden in sessionStorage.");
                return;
            }

            const query: string = "SELECT post_id, username, title, content, codesnippet, created_at FROM post WHERE post_id = ?";

            // Voer de query uit en geef de post_id door als parameter
            type PostDetails = {
                commentCount: number; post_id: number; username: string; title: string; content: string; codesnippet: string; created_at: string 
};
            const result: PostDetails[] | string = await api.queryDatabase(query, [postId]);

            if (typeof result === "string") {
                console.error("Error from queryDatabase:", result);
                return;
            }

            if (!Array.isArray(result)) {
                console.error("Unexpected result from queryDatabase:", result);
                return;
            }

            if (result.length > 0) {
                console.log("Postdetails:", result[0]);
                const title: string = result[0].title;
                const titeltje: HTMLElement | null = document.getElementById("titel");
                if (titeltje) titeltje.innerText = title;

                const content: string = result[0].content;
                const contentplaatsen: HTMLElement | null = document.getElementById("content");
                if (contentplaatsen) contentplaatsen.innerText = content;

                const created_at: string = result[0].created_at;
                const datumpje: HTMLElement | null = document.getElementById("datum");
                if (datumpje) datumpje.innerText = created_at;

                const username: string = result[0].username;
                const gebruikersnaampje: HTMLElement | null = document.getElementById("naam");
                if (gebruikersnaampje) gebruikersnaampje.innerText = username;

                const codesnippet: string = result[0].codesnippet;
                const codetextje: HTMLElement | null = document.getElementById("code-snippet");
                if (codetextje) codetextje.innerText = codesnippet;

                const commentCount: number = result[0].commentCount;
                const commentcounter: HTMLElement | null = document.getElementById("commentteller");

                if (commentcounter) {
                    commentcounter.innerText = commentCount.toString();
                }
            }
            else {
                console.log("Geen postdetails gevonden voor post_id:", postId);
            }
        }
        catch (error) {
            console.error("Fout bij het ophalen van de postdetails:", error);
        }
    }
}
