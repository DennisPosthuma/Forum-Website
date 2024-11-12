export class Logininloggen {
    private gebruikersnaamInput: HTMLInputElement;
    private wachtwoordInput: HTMLInputElement;
    private inloggenknop: HTMLButtonElement;

    // Constructor ontvangt de invoervelden
    public constructor(gebruikersnaamInput: HTMLInputElement, wachtwoordInput: HTMLInputElement, inloggenknop: HTMLButtonElement) {
        this.gebruikersnaamInput = gebruikersnaamInput;
        this.wachtwoordInput = wachtwoordInput;
        this.inloggenknop = loginButton;

        this.inloggenknop.addEventListener("click", () => this.onClickLogin());
    }

    // Functie om de waarden van gebruikersnaam en wachtwoord te loggen
    public async onClickLogin(): Promise<void> {
        const gebruikersnaam = this.gebruikersnaamInput.value;
        const wachtwoord = this.wachtwoordInput.value;

        console.log("Gebruikersnaam:", gebruikersnaam);
        console.log("Wachtwoord:", wachtwoord);

        // Hier kun je verdere logica toevoegen voor het inloggen
        // Bijvoorbeeld het versturen van de gegevens naar een server
    }
}
