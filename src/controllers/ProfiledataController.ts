import "../hicConfig";
import { User } from "../models/User";

export class ProfiledataController {
    public view: HTMLElement;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "", "", "", "", "");

        const deleteButton: HTMLElement | null = document.querySelector("#delete-account-button");
        if (deleteButton) {
            deleteButton.addEventListener("click", this.showDeleteConfirmation.bind(this));
        }
    }

    public async manageProfiledata(): Promise<void> {
        try {
            const id: string | null = sessionStorage.getItem("user_id");

            if (!id) {
                console.error("Geen username gevonden in sessionStorage.");
                return;
            }

            // Haal de postdetails op met postId
            const userDetails: { id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }[] = (await this.user.userdataforfieldsprofilepage(String(id))).map(user => ({
                id: user.user_id,
                profilepicture: user.profilepicture,
                username: user.username,
                email: user.email,
                birthdate: user.birthdate,
                expertise: user.expertise,
                years_experience: user.years_experience,
            }));
            console.log("dit zijn de gebruikersdetails ", userDetails);

            // Controleer of postDetails niet leeg is en pak het eerste object
            if (userDetails.length > 0) {
                const user: { id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string } = userDetails[0];
                console.log("Userdetails:", user);

                const profielplaatje: HTMLImageElement | null = document.getElementById("profielfotootje") as HTMLImageElement | null;

                if (profielplaatje) {
                    profielplaatje.src = user.profilepicture;
                    console.log("Dit is de URL: ", profielplaatje.src);
                }

                const naamvangebruikertje: HTMLElement | null = document.getElementById("gebruiker");
                if (naamvangebruikertje) naamvangebruikertje.innerText = user.username;

                const contentplaatsen: HTMLElement | null = document.getElementById("mail");
                if (contentplaatsen) contentplaatsen.innerText = user.email;

                const geboortedatumplaatsen: HTMLElement | null = document.getElementById("geboortedatum");
                if (geboortedatumplaatsen) geboortedatumplaatsen.innerText = user.birthdate;

                const expertiseplaatsen: HTMLElement | null = document.getElementById("expertisetje");
                if (expertiseplaatsen) expertiseplaatsen.innerText = user.expertise;

                const years_experienceplaatsen: HTMLElement | null = document.getElementById("jaren-ervaring");
                if (years_experienceplaatsen) years_experienceplaatsen.innerText = user.years_experience;
            }
        }

        catch (error) {
            console.error("Fout bij het ophalen van de postdetails:", error);
        }
    }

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
