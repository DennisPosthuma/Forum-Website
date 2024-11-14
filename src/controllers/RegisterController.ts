import { User } from "../models/User";

export class RegisterController {
    public view: HTMLElement;

    public constructor(view: HTMLElement) {
        this.view = view;
    }

    public onClickRegister(): void {
        const usernameInput: HTMLInputElement = document.querySelector("#username")!;
        const passwordInput: HTMLInputElement = document.querySelector("#wachtwoord")!;
        const emailInput: HTMLInputElement = document.querySelector("#email")!;
        const registerButton: HTMLButtonElement = document.querySelector("#registreer_button")!;

        registerButton.addEventListener("click", async () => {
            const username: string = usernameInput.value;
            const password: string = passwordInput.value;
            const email: string = emailInput.value;

            // Controleer of de velden zijn ingevuld
            if (username && password && email) {
                // Controleer of de gebruiker al bestaat
                const userExists: boolean = await User.doesUserExist(username, email);
                if (userExists) {
                    console.log("Gebruiker bestaat al.");
                    alert("De gebruiker met deze gebruikersnaam of e-mail bestaat al.");
                    return;
                }

                // Maak de nieuwe gebruiker aan
                const success: boolean = await User.createUser(username, password, email);
                if (success) {
                    console.log("Registratie succesvol.");
                    alert("Je bent succesvol geregistreerd!");
                    // Redirect of toon succesbericht
                }
                else {
                    console.log("Er is een fout opgetreden bij de registratie.");
                    alert("Er is iets misgegaan tijdens de registratie. Probeer het opnieuw.");
                }
            }
            else {
                console.log("Vul alle velden in.");
                alert("Vul alle velden in.");
            }
        });
    }
}

// // CRUD
// public static async doesUserExistsForEmail(email: string): Promise<boolean | undefined> {
// }

// public static async doesUserExistsForUsername(username: string):  Promise<boolean | undefined> {
// }

// public static async getUserById(id: number): Promise<User | undefined> {
// }

// public static async getUserByEmailAndPassword(email: string, password: string): Promise<User | undefined> {
// }

// public async create(): Promise<boolean> {
// }

// public async update(): Promise<boolean> {
// }

// public async delete(): Promise<boolean> {
