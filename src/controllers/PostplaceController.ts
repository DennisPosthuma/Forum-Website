import "../hicConfig";
import { api } from "@hboictcloud/api";

export class PostplaceController {
    public constructor(private view: HTMLElement) {
        this.view = view;
    };

    public async postplacer(): Promise<void> {
        try {
            const result: Array<unknown> = await api.queryDatabase("SELECT post_id, username, title, created_at, commentCount FROM post ORDER BY created_at DESC") as Array<{ post_id: number; username: string; title: string; created_at: string; commentCount: number }>;

            console.log(result);

            if (result.length !== 0) {
                // Leeg de view niet meer, maar voeg posts toe zonder innerHTML te resetten
                result.forEach(post => {
                    // Maak een nieuwe div aan voor elke post
                    const postDiv = document.createElement("div");
                    postDiv.classList.add("post");
                    postDiv.setAttribute("data-post-id", post.post_id.toString());

                    postDiv.innerHTML = `
                        <div class="top-row">
                            <p id="gebruikersnaam">${post.username}</p>
                            <p id="datum">${(post.created_at)}</p>
                        </div>
                        <p id="titel">${post.title}</p>
                    `;

                    // Voeg de postDiv toe aan de view
                    this.view.appendChild(postDiv);

                    // Voeg de event listener toe voor klik
                    postDiv.addEventListener("click", () => {
                        const postId = postDiv.getAttribute("data-post-id");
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
};
