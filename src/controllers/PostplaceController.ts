import "../hicConfig";
import { api } from "@hboictcloud/api";

export class PostplaceController {
    public constructor(private view: HTMLElement) {
        this.view = view;
    };

    public async postplacer(): Promise<void> {
        try {
            const result: Array<unknown> = await api.queryDatabase("SELECT username, title, created_at FROM post") as Array<{ username: string; title: string; created_at: string }>;
            console.log(result);

            if (result.length !== 0) {
                result.sort((a, b) => b.created_at.localeCompare(a.created_at));

                this.view.innerHTML = "";

                result.forEach(post => {
                    this.view.innerHTML += `
                    <div class="post">
                        <div class="top-row">
                            <p id="gebruikersnaam">${post.username}</p>
                            <p id="datum">${(post.created_at)}</p>
                        </div>
                        <p id="titel">${post.title}</p>
                    </div>
                `;
                });
            }
        }

        catch (error) {
            console.log("Er is een fout opgetreden bij het registreren:", error);
        }
    }
};
