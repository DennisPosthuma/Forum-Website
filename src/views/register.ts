import { api } from "@hboictcloud/api";
import "../hicConfig";
// Haal de elementen van de HTML op met querySelector
const usernameInput: HTMLInputElement = document.querySelector("#username")!;
const passwordInput: HTMLInputElement = document.querySelector("#wachtwoord")!;
const emailInput: HTMLInputElement = document.querySelector("#email")!;
const registerButton: HTMLButtonElement = document.querySelector("#registreer_button")!;

registerButton.addEventListener("click", async function () {
    // Haal de waarden van de invoervelden op
    const username: string = usernameInput.value;
    const password: string = passwordInput.value;
    const email: string = emailInput.value;

    // Controleer of alle velden zijn ingevuld
    if (username && password && email) {
        try {
            // Maak een insert query aan om de gebruiker toe te voegen
            const result: unknown = await api.queryDatabase(
                "INSERT INTO user (username, password, email) VALUES (?, ?, ?)",
                usernameInput.value,
                passwordInput.value,
                emailInput.value
            );

            // Verifieer het resultaat indien nodig
            if (typeof result === "object" && result !== null) {
                console.log("Registratie succesvol:", result);
            }
            else {
                console.log("Onverwacht resultaat:", result);
            }
        }
        catch (error) {
            console.error("Er is een fout opgetreden bij het registreren:", error);
        }
    }
    else {
        console.log("Vul alle velden in.");
    }
});
