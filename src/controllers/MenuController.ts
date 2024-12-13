export class MenuController {
    private showModal(message: string, onConfirm: () => void): void {
        const dialog: HTMLDialogElement = document.createElement("dialog");
        dialog.innerHTML = `
            <div class="modal-header">
                <span class="modal-title">Bevestiging</span>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <p>${message}</p>
            </div>
            <div class="modal-footer">
                <button class="modal-button confirm">OK</button>
                <button class="modal-button cancel">Annuleren</button>
            </div>
        `;

        document.body.appendChild(dialog);

        const closeModal: () => void = (): void => {
            dialog.close();
            dialog.remove();
        };

        dialog.querySelector(".modal-close")?.addEventListener("click", closeModal);
        dialog.querySelector(".cancel")?.addEventListener("click", closeModal);
        dialog.querySelector(".confirm")?.addEventListener("click", () => {
            closeModal();
            onConfirm();
        });

        dialog.showModal();
    }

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
            console.error("Menu wordt niet ingeladen:", error);
            return Promise.resolve(`
                <ul>
                    <li><a href="/index.html">Home</a></li>
                    <li><a href="/inloggen.html">Inloggen</a></li>
                    <li><a href="/register.html">Registreren</a></li>
                </ul>
            `);
        }
    }

    public bindLogout(): void {
        const logoutButton: HTMLElement | null = document.getElementById("logoutButton");
        if (logoutButton) {
            logoutButton.addEventListener("click", () => {
                this.showModal("Weet je zeker dat je wilt uitloggen?", () => {
                    sessionStorage.clear();
                    this.showModal("Je bent succesvol uitgelogd.", () => {
                        location.reload();
                    });
                });
            });
        }
    }
}
