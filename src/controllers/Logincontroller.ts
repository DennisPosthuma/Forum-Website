import "../hicConfig";
import { User } from "../models/User";

export class LoginController {
    public view: HTMLElement;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "");
    }

    private GetInputdata(): { username: string; password: string } {
        const username: string = (this.view.querySelector("#inloggen") as HTMLInputElement).value;
        const password: string = (this.view.querySelector("#wachtwoord") as HTMLInputElement).value;
        return { username, password };
    }

    public async onClickLogin(): Promise<void> {
        const { username, password } = this.GetInputdata();
        console.log(username);
        console.log(password);
        sessionStorage.setItem("username", username);

        if (username && password) {
            try {
                // Maak een insert query aan om de gebruiker toe te voegen
                const success: boolean = await this.user.loginUser(username, password);

                if (success) {
                    alert("Je bent succesvol ingelogd");
                    window.location.href = "index.html";
                }

                else {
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
