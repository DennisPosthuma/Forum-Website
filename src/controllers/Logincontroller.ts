import "../hicConfig";
import { User } from "../models/User";

export class LoginController {
    public view: HTMLElement;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "", "", "", "");
    }

    // Haalt de ingevoerde waarden op uit het HTML inputveld
    private GetInputdata(): { username: string; password: string } {
        const username: string = (this.view.querySelector("#inloggen") as HTMLInputElement).value;
        const password: string = (this.view.querySelector("#wachtwoord") as HTMLInputElement).value;
        return { username, password };
    }

    // Functie die ervoor zorgt dat een gebruiker succesvol wordt ingelogd
    public async onClickLogin(): Promise<void> {
        const { username, password } = this.GetInputdata(); // Roept de functie GetInputdata op
        sessionStorage.setItem("username", username); // Zet de gebruikersnaam in de sessionstorage

        if (username && password) {
            try {
                // Maak een insert query aan om de gebruiker toe te voegen
                const success: boolean = await this.user.loginUser(username, password);

                if (success) {
                    alert("Je bent succesvol ingelogd");
                    window.location.href = "index.html"; // Je wordt doorgeleid naar de homepagina
                }

                else {
                    // Geeft een melding als er geen account is gevonden
                    alert("Er is geen account gevonden");
                };

                // Verifieer het resultaat indien nodig
                if (typeof success === "object") {
                    console.log("Inloggen gelukt", success);
                }
                else {
                    console.log("Onverwacht resultaat", success);
                }
            }

            catch (error) {
                console.error("Er is een fout opgetreden bij het registreren:", error);
            }
        }
        else {
            console.log("Vul alle velden in.");
        }
    }
};
