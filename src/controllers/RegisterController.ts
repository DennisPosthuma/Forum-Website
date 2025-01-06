import { User } from "../models/User";

export class RegisterController {
    public view: HTMLElement;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "", "", "", "", "");
    }

    private isValidEmail(email: string): boolean {
        const emailRegex: RegExp = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return emailRegex.test(email);
    }

    private isValidPassword(password: string): boolean {
        const passwordRegex: RegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        return passwordRegex.test(password);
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

    public onClickRegister(): void {
        const usernameInput: HTMLInputElement = document.querySelector("#username")!;
        const passwordInput: HTMLInputElement = document.querySelector("#wachtwoord")!;
        const emailInput: HTMLInputElement = document.querySelector("#email")!;
        const registerButton: HTMLButtonElement = document.querySelector("#registreer_button")!;

        registerButton.addEventListener("click", async () => {
            const profilepicture: string = "";
            const username: string = usernameInput.value;
            const password: string = passwordInput.value;
            const email: string = emailInput.value;
            const birthdate: string = "Onbekend";
            const expertise: string = "Onbekend";
            const years_experience: string = "Onbekend";

            if (username && password && email) {
                if (!this.isValidEmail(email)) {
                    this.showModal("Voer een geldig e-mailadres in.", () => {});
                    return;
                }

                const emailExists: boolean = await User.doesUserExistByEmail(email);
                if (emailExists) {
                    this.showModal("Dit e-mailadres is al geregistreerd. Gebruik een ander e-mailadres.", () => {});
                    return;
                }

                if (!this.isValidPassword(password)) {
                    this.showModal("Het wachtwoord moet minimaal 8 tekens lang zijn, een hoofdletter, een kleine letter en een cijfer bevatten.", () => {});
                    return;
                }

                const newUser: User = new User(profilepicture, username, password, email, birthdate, expertise, years_experience);
                const result: number | boolean | null = await this.user.createUser(
                    newUser.profilepicture,
                    newUser.username,
                    newUser.password,
                    newUser.email,
                    newUser.birthdate,
                    newUser.expertise,
                    newUser.years_experience
                );

                if (typeof result === "number" && result > 0) {
                    this.showModal("Je bent succesvol geregistreerd!", () => {
                        window.location.href = "inloggen.html";
                    });
                }
                else {
                    this.showModal("Er bestaat al een account met dit e-mailadres. Probeer het opnieuw.", () => {});
                }
            }
            else {
                this.showModal("Vul alle velden in.", () => {});
            }
        });
    }
}
