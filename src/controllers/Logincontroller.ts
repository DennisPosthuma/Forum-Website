import { error } from "console";
import "../hicConfig";
import { api } from "@hboictcloud/api";

export class LoginController {
    public constructor(private view: HTMLElement) {};

    private GetInputdata(): { username: string; password: string } {
        const username: string = (this.view.querySelector("#inloggen") as HTMLInputElement).value;
        const password: string = (this.view.querySelector("#wachtwoord") as HTMLInputElement).value;
        return { username, password };
    }

    public async onClickLogin(): Promise<void> {
        const { username, password } = this.GetInputdata();
        console.log(username);
        console.log(password);

        if (username && password) {
            try {
                // Maak een insert query aan om de gebruiker toe te voegen
                const result: unknown = await api.queryDatabase(
                    "SELECT * FROM user WHERE username = ? AND password = ?",
                    username,
                    password
                );

                if (result.length === 0) {
                    alert("Er is geen account gevonden");
                }

                else {
                    console.log("Er is een account gevonden");
                    window.location.href = "index.html";
                }

                // Verifieer het resultaat indien nodig
                if (typeof result === "object" && result !== null) {
                    console.log("Inloggen gelukt", result);
                }
                else {
                    console.log("Onverwacht resultaat", result);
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
