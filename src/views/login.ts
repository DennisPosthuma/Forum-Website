import { Logininloggen } from "../controllers/Logincontroller";

function inloggen(): void {
    // Verkrijg de invoervelden
    const gebruikersnaamInput = document.getElementById("inloggen") as HTMLInputElement;
    const wachtwoordInput = document.getElementById("wachtwoord") as HTMLInputElement;
    const inloggenknop = document.getElementById("loginknopje") as HTMLButtonElement;

    // Controleer of de elementen bestaan
    if (gebruikersnaamInput && wachtwoordInput && loginButton) {
        // Maak een nieuw object van Logininloggen en geef de invoervelden door
        const logininloggen = new Logininloggen(gebruikersnaamInput, wachtwoordInput, loginButton);
    }

    else {
        console.error("De benodigde elementen zijn niet gevonden.");
    }
}

// Roep de functie inloggen aan
inloggen();
