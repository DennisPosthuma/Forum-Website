// Haal de elementen van de HTML op met querySelector
const usernameInput: HTMLInputElement = document.querySelector("#username")!;
const passwordInput: HTMLInputElement = document.querySelector("#wachtwoord")!;
const emailInput: HTMLInputElement = document.querySelector("#email")!;
const registerButton: HTMLButtonElement = document.querySelector("#registreer_button")!;

// Voeg een event listener toe aan de register knop
registerButton.addEventListener("click", function () {
    // Haal de waarden van de invoervelden op
    const username: string = usernameInput.value;
    const password: string = passwordInput.value;
    const email: string = emailInput.value;

    // Controleer of alle velden zijn ingevuld
    if (username && password && email) {
        // Sla de gegevens op in localStorage (of gebruik een andere methode zoals een server call)
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);
        localStorage.setItem("email", email);

        // Geef feedback aan de gebruiker (bijvoorbeeld een succesbericht)
        alert("Account succesvol geregistreerd!");
    }
    else {
        // Geef een foutmelding als niet alle velden zijn ingevuld
        alert("Vul alle velden in.");
    }
});
