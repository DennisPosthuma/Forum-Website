import "../hicConfig";
import { api } from "@hboictcloud/api";

export class DetailController {
    protected view: HTMLElement;

    public constructor(view: HTMLElement) {
        this.view = view;
    }

    public async placepostdetails(): Promise<void> {
        try {
            const postId = sessionStorage.getItem("post_id");

            if (!postId) {
                console.error("Geen post_id gevonden in sessionStorage.");
                return;
            }

            const query = "SELECT post_id, username, title, content, codesnippet, created_at FROM post WHERE post_id = ?";

            // Voer de query uit en geef de post_id door als parameter
            const result = await api.queryDatabase(query, [postId]) as Array<{ post_id: number; username: string; title: string; content: string; codesnippet: string; created_at: string; }>;

            if (result.length > 0) {
                console.log("Postdetails:", result[0]);
                const title = result[0].title;
                const titeltje = document.getElementById("titel");
                titeltje.innerText = title;

                const content = result[0].content;
                const contentplaatsen = document.getElementById("content");
                contentplaatsen.innerText = content;

                const created_at = result[0].created_at;
                const datumpje = document.getElementById("datum");
                datumpje.innerText = created_at;

                const username = result[0].username;
                const gebruikersnaampje = document.getElementById("naam");
                gebruikersnaampje.innerText = username;

                const codesnippet = result[0].codesnippet;
                const codetextje = document.getElementById("code-snippet");
                codetextje.innerText = codesnippet;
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
