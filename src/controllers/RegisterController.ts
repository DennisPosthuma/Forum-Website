import { User } from "../models/User";

export class RegisterController {
    public view: HTMLElement;

    public constructor(view: HTMLElement) {
        this.view = view;
    }

    // Functie om te valideren of een e-mailadres geldig is
    private isValidEmail(email: string): boolean {
        const emailRegex: RegExp = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return emailRegex.test(email);
    }

    // Functie om te valideren of een wachtwoord veilig is
    private isValidPassword(password: string): boolean {
        // Minimaal 8 tekens, minstens 1 hoofdletter, 1 kleine letter, 1 cijfer
        const passwordRegex: RegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        return passwordRegex.test(password);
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
                // Valideer e-mailadres
                if (!this.isValidEmail(email)) {
                    console.log("Ongeldig e-mailadres.");
                    alert("Voer een geldig e-mailadres in.");
                    return;
                }

                // Controleer of het e-mailadres al bestaat
                const emailExists: boolean = await User.doesUserExistByEmail(email);
                if (emailExists) {
                    console.log("E-mailadres bestaat al.");
                    alert("Dit e-mailadres is al geregistreerd. Gebruik een ander e-mailadres.");
                    return;
                }

                // Valideer wachtwoord
                if (!this.isValidPassword(password)) {
                    console.log("Wachtwoord voldoet niet aan de vereisten.");
                    alert("Het wachtwoord moet minimaal 8 tekens lang zijn, een hoofdletter, een kleine letter en een cijfer bevatten.");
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
