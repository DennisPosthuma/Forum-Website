export class MenuController {
    public getMenuHTML(): Promise<string> {
        try {
            const isLoggedIn: boolean = sessionStorage.getItem("username") !== null;
            if (isLoggedIn) {
                const username: string | null = sessionStorage.getItem("username");
                return Promise.resolve(`
                    <ul>
                        <li><span>Welkom, ${username}</span></li>
                        <li><a href="/index.html">Home</a></li>
                        <li><a href="post.html">Creëer Post</a></p>
                        <li><a href="profielpagina.html">Profiel</a></li>
                        <li><button id="logoutButton" class="logout">Uitloggen</button></li>
                    </ul>
                `);
            }
            else {
                return Promise.resolve(`
                    <ul>
                        <li><a href="/index.html">Home</a></li>
                        <li><a href="/inloggen.html">Inloggen</a></li>
                        <li><a href="/register.html">Registreren</a></li>
                    </ul>
                `);
            }
        }
        catch (error) {
            console.error("Menu word niet ingeladen:", error);
            return Promise.resolve(`
                <ul>
                    <li><a href="/index.html">Home</a></li>
                    <li><a href="/inloggen.html">Inloggen</a></li>
                    <li><a href="/register.html">Registreren</a></li>
                </ul>
            `);
        }
    }

    // Voeg logout-functionaliteit toe
    public bindLogout(): void {
        const logoutButton: HTMLElement | null = document.getElementById("logoutButton");
        if (logoutButton) {
            logoutButton.addEventListener("click", () => {
                const confirmation: boolean = confirm("Weet je zeker dat je wilt uitloggen?");
                if (confirmation) {
                    sessionStorage.clear();
                    alert("Je bent succesvol uitgelogd.");
                    location.reload();
                }
            });
        }
    }
}
