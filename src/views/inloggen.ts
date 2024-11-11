function inlogvelder(): void {
    const gebruikersnaam: string = (<HTMLInputElement> document.getElementById("inloggen")).value;
    const wachtwoord: string = (<HTMLInputElement> document.getElementById("wachtwoord")).value;
    console.log(wachtwoord);
    console.log(gebruikersnaam);
}

document.getElementById("loginknop")?.addEventListener("click", () => {
    inlogvelder();
});
