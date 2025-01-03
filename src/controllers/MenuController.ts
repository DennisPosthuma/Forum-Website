import "../hicConfig";
import { User } from "../models/User";

export class MenuController {
    public view: HTMLElement;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "", "", "", "", "");
    }

    private showModal(message: string, onConfirm: () => void): void {
        const dialog: HTMLDialogElement = document.createElement("dialog");
        dialog.innerHTML = `
            <div class="modal-header">
                <span class="modal-title">Bevestiging</span>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <p>${message}</p>
            </div>
            <div class="modal-footer">
                <button class="modal-button confirm">OK</button>
                <button class="modal-button cancel">Annuleren</button>
            </div>
        `;

        document.body.appendChild(dialog);

        const closeModal: () => void = (): void => {
            dialog.close();
            dialog.remove();
        };

        dialog.querySelector(".modal-close")?.addEventListener("click", closeModal);
        dialog.querySelector(".cancel")?.addEventListener("click", closeModal);
        dialog.querySelector(".confirm")?.addEventListener("click", () => {
            closeModal();
            onConfirm();
        });

        dialog.showModal();
    }

    public async getMenuHTML(): Promise<string> {
        try {
            const isLoggedIn: boolean = sessionStorage.getItem("username") !== null;
            if (isLoggedIn) {
                await this.PlaceProfilePicture();
                const username: string | null = sessionStorage.getItem("username");
                return await Promise.resolve(`
                    <ul>
                        <li><img id="profielfotoveld"></img></li>
                        <li><span>Welkom, ${username}</span></li>
                        <li><a href="/index.html">Home</a></li>
                        <li><a href="post.html">Creëer Post</a></p>
                        <li><a href="profielpagina.html">Profiel</a></li>
                        <li><button id="logoutButton" class="logout">Uitloggen</button></li>
                    </ul>
                `);
            }
            else {
                return await Promise.resolve(`
                    <ul>
                        <li><a href="/index.html">Home</a></li>
                        <li><a href="/inloggen.html">Inloggen</a></li>
                        <li><a href="/register.html">Registreren</a></li>
                    </ul>
                `);
            }
        }
        catch (error) {
            console.error("Menu wordt niet ingeladen:", error);
            return Promise.resolve(`
                <ul>
                    <li><a href="/index.html">Home</a></li>
                    <li><a href="/inloggen.html">Inloggen</a></li>
                    <li><a href="/register.html">Registreren</a></li>
                </ul>
            `);
        }
    }

    public async PlaceProfilePicture(): Promise<string> {
        try {
            const id: string | null = sessionStorage.getItem("user_id");
            console.log(id);

            if (!id) {
                console.error("Geen user_id gevonden in sessionStorage.");
                return "";
            }

            const userDetails: { id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }[] = (await this.user.userdataforfieldsprofilepage(id)).map((user: { user_id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }) => ({
                id: user.user_id,
                profilepicture: user.profilepicture,
                username: user.username,
                email: user.email,
                birthdate: user.birthdate,
                expertise: user.expertise,
                years_experience: user.years_experience,
            }));

            if (userDetails.length > 0) {
                const user: { id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string } = userDetails[0];
                console.log("Userdetails:", user);

                const profielplaatje: HTMLImageElement | null = document.querySelector("#profielfotoveld");

                if (profielplaatje) {
                    profielplaatje.src = user.profilepicture;
                    console.log("Dit is de URL: ", profielplaatje.src);
                    return user.profilepicture; // Retourneer de URL van de profielfoto
                }

                else {
                    console.error("Element met ID 'profielfotoveld' niet gevonden.");
                    return "";
                }
            }

            else {
                console.error("Geen gebruikersdetails gevonden.");
                return "";
            }
        }

        catch (error) {
            console.error("Er is een fout opgetreden:", error);
            return ""; // Retourneer een lege string bij een fout
        }
    }

    public bindLogout(): void {
        const logoutButton: HTMLElement | null = document.getElementById("logoutButton");
        if (logoutButton) {
            logoutButton.addEventListener("click", () => {
                this.showModal("Weet je zeker dat je wilt uitloggen?", () => {
                    sessionStorage.clear();
                    this.showModal("Je bent succesvol uitgelogd.", () => {
                        location.reload();
                    });
                });
            });
        }
    }
}
