import "../hicConfig";
import { User } from "../models/User";

export class LoginController {
    private view: HTMLElement;
    private user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "", "", "", "", "");
    }

    // Deze hunctie haalt de waarden van de ingevoerde gebruikersnaam en wachtwoord op uit de invoervelden
    private GetInputdata(): { username: string; password: string } {
        const username: string = (this.view.querySelector("#inloggen") as HTMLInputElement).value;
        const password: string = (this.view.querySelector("#wachtwoord") as HTMLInputElement).value;
        return { username, password };
    }

    public async onClickLogin(): Promise<void> {
        const { username, password } = this.GetInputdata();

        if (username && password) {
            try {
                const userId: number | null = await this.user.loginUser(username, password);

                if (userId !== null) {
                    sessionStorage.setItem("username", username);
                    sessionStorage.setItem("user_id", userId.toString());

                    this.showModal("Je bent succesvol ingelogd.", () => {
                        window.location.href = "index.html";
                    });
                }
                else {
                    this.showModal("Er is geen account gevonden met deze gegevens.", () => {});
                }
            }
            catch (error) {
                console.error("Er is een fout opgetreden bij het inloggen:", error);
                this.showModal("Er is een fout opgetreden bij het inloggen. Probeer het opnieuw.", () => {});
            }
        }
        else {
            this.showModal("Vul alle velden in.", () => {});
        }
    }

    private showModal(message: string, onConfirm: () => void): void {
        const dialog: HTMLDialogElement = document.createElement("dialog");
        dialog.innerHTML = `
            <div class="modal-header">
                <span class="modal-title">Melding</span>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <p>${message}</p>
            </div>
            <div class="modal-footer">
                <button class="modal-button confirm">OK</button>
            </div>
        `;

        document.body.appendChild(dialog);

        const closeModal: () => void = () => {
            dialog.close();
            dialog.remove();
        };

        dialog.querySelector(".modal-close")?.addEventListener("click", closeModal);
        dialog.querySelector(".confirm")?.addEventListener("click", () => {
            closeModal();
            onConfirm();
        });

        dialog.showModal();
    }
}
