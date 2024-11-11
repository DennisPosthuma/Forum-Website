function inlogvelder(): void {
    const gebruikersnaam: HTMLElement = document.querySelector("inloggen") as HTMLElement;
    const wachtwoord: HTMLElement = document.querySelector("wachtwoord") as HTMLElement;
    console.log(wachtwoord);
    console.log(gebruikersnaam);
}

document.getElementById("loginknop")?.addEventListener("click", () => {
    inlogvelder();
});
