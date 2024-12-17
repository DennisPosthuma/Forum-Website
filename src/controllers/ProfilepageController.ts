import "../hicConfig";
import { Comment } from "../models/Comment";
import { Post } from "../models/Post";
import { api } from "@hboictcloud/api";

export class PostplaceController {
    public view: HTMLElement;
    public comment: Comment;
    public postje: Post;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.comment = new Comment("", "", "", "", 0); // Lege constructor, je kunt deze later aanpassen
        this.postje = new Post("", "", "", "", "");

        // Voeg event listener toe aan de delete-knop
        const deleteButton: HTMLElement | null = document.querySelector("#delete-account-button");
        if (deleteButton) {
            deleteButton.addEventListener("click", this.showDeleteConfirmation.bind(this));
        }
    }

    // Functie om de bevestigingsmodal te tonen
    private showDeleteConfirmation(): void {
        const dialog: HTMLDialogElement = document.createElement("dialog");
        dialog.innerHTML = `
            <div class="modal-header">
                <span class="modal-title">Bevestiging</span>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <p>Weet je zeker dat je je account wilt verwijderen? Dit kan niet ongedaan worden gemaakt.</p>
            </div>
            <div class="modal-footer">
                <button class="modal-button confirm">Ja, verwijder mijn account</button>
                <button class="modal-button cancel">Annuleer</button>
            </div>
        `;
        document.body.appendChild(dialog);

        const closeModal: () => void = () => {
            dialog.close();
            dialog.remove();
        };

        dialog.querySelector(".modal-close")?.addEventListener("click", closeModal);

        // Wanneer de gebruiker bevestigt, wordt de deleteUserById functie aangeroepen
        dialog.querySelector(".confirm")?.addEventListener("click", async () => {
            const userId: number = parseInt(sessionStorage.getItem("User_id") ?? "");
            if (userId) {
                await this.deleteUserById(userId); // Verwijder de gebruiker
                closeModal();
            }
        });

        // Annuleer de actie wanneer op "Annuleer" wordt gedrukt
        dialog.querySelector(".cancel")?.addEventListener("click", closeModal);

        dialog.showModal();
    }

    // Cascade delete van een gebruiker en al zijn/haar gegevens
    public async deleteUserById(userId: number): Promise<void> {
        try {
            // Verwijder eerst gerelateerde gegevens van de gebruiker (bijvoorbeeld posts en reacties)
            await this.deleteUserPosts(userId);
            await this.deleteUserComments(userId);

            // Verwijder de gebruiker zelf
            const result: string | unknown[] | { affectedRows: number } = await api.queryDatabase(
                "DELETE FROM user WHERE user_id = ?",
                userId
            );

            if (typeof result === "string" || Array.isArray(result)) {
                throw new Error("Onverwacht resultaat type");
            }

            // Controleer of de gebruiker succesvol verwijderd is
            if (result.affectedRows === 0) {
                throw new Error("Gebruiker niet gevonden of al verwijderd.");
            }

            console.log("Gebruiker en gerelateerde gegevens succesvol verwijderd.");
            window.location.href = "login.html"; // Redirect naar inlogpagina na verwijdering
        } catch (error) {
            console.error("Fout bij het verwijderen van de gebruiker:", error);
        }
    }

    // Verwijder posts die horen bij de gebruiker
    private async deleteUserPosts(userId: number): Promise<void> {
        try {
            const result: string | unknown[] | { affectedRows: number } = await api.queryDatabase(
                "DELETE FROM posts WHERE user_id = ?",
                userId
            );

            if (typeof result === "string" || Array.isArray(result)) {
                throw new Error("Onverwacht resultaat type");
            }

            console.log(`${result.affectedRows} posts verwijderd.`);
        } catch (error) {
            console.error("Fout bij het verwijderen van posts:", error);
        }
    }

    // Verwijder reacties die horen bij de gebruiker
    private async deleteUserComments(userId: number): Promise<void> {
        try {
            const result: string | unknown[] | { affectedRows: number } = await api.queryDatabase(
                "DELETE FROM comments WHERE user_id = ?",
                userId
            );

            if (typeof result === "string" || Array.isArray(result)) {
                throw new Error("Onverwacht resultaat type");
            }

            console.log(`${result.affectedRows} reacties verwijderd.`);
        } catch (error) {
            console.error("Fout bij het verwijderen van reacties:", error);
        }
    }
}
