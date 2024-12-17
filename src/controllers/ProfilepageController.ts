import "../hicConfig";
import { User } from "../models/User";

export class PostplaceController {
    public view: HTMLElement;

    public constructor(view: HTMLElement) {
        this.view = view;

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
            const userId: number = parseInt(sessionStorage.getItem("user_id") ?? "");
            console.log("Gebruiker ID voor verwijderen:", userId);
            if (userId) {
                try {
                    // Verwijder de gebruiker
                    await User.deleteUserById(userId);

                    // Wis de session storage
                    sessionStorage.clear();

                    // Redirect naar de homepage
                    window.location.href = "index.html";

                    closeModal();
                }
                catch (error) {
                    console.error("Er is een fout opgetreden bij het verwijderen van de gebruiker.", error);
                }
            }
            else {
                console.error("Geen gebruikers-ID gevonden.");
            }
        });

        // Annuleer de actie wanneer op "Annuleer" wordt gedrukt
        dialog.querySelector(".cancel")?.addEventListener("click", closeModal);

        dialog.showModal();
    }
}
