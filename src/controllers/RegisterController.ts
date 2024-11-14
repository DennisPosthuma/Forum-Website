import { User } from "../models/User";

export class RegisterController {
    public view: HTMLElement;
    public user!: User;
    public constructor(view: HTMLElement) {
        this.view = view;
    }

    // Functie om te valideren of een e-mailadres geldig is (from chatgpt)
    private isValidEmail(email: string): boolean {
        const emailRegex: RegExp = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return emailRegex.test(email);
    }

    // Functie om te valideren of een wachtwoord veilig is (from chatgpt)
    private isValidPassword(password: string): boolean {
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
                // Valideert het e-mailadres
                if (!this.isValidEmail(email)) {
                    console.log("Ongeldig e-mailadres.");
                    alert("Voer een geldig e-mailadres in.");
                    return;
                }

                // Controleert of het e-mailadres al bestaat
                const emailExists: boolean = await this.user.doesUserExistByEmail(email);
                if (emailExists) {
                    console.log("E-mailadres bestaat al.");
                    alert("Dit e-mailadres is al geregistreerd. Gebruik een ander e-mailadres.");
                    return;
                }

                // Valideert het wachtwoord
                if (!this.isValidPassword(password)) {
                    console.log("Wachtwoord voldoet niet aan de vereisten.");
                    alert("Het wachtwoord moet minimaal 8 tekens lang zijn, een hoofdletter, een kleine letter en een cijfer bevatten.");
                    return;
                }

                // Maakt de nieuwe gebruiker aan
                const newUser: User = new User(username, password, email);
                newUser.username = username;
                newUser.password = password;
                newUser.email = email;

                // Geeft een succes berricht of een redirect met een aleert om het opneiw te maken
                const success: boolean = await this.user.createUser(newUser.username, newUser.password, newUser.email);
                if (success) {
                    console.log("Registratie succesvol.");
                    alert("Je bent succesvol geregistreerd!");
                    window.location.href = "inloggen.html";
                }
                else {
                    console.log("Er is een fout opgetreden bij de registratie.");
                    alert("Er bestaat al een account met dee E-mail. Probeer het opnieuw.");
                }
            }
            else {
                console.log("Vul alle velden in.");
                alert("Vul alle velden in.");
            }
        });
    }
}
