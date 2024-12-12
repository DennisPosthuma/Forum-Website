import "../hicConfig";
import { User } from "../models/User";

export class LoginController {
    public view: HTMLElement;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "", "", "", "");
    }

    // Haalt de ingevoerde waarden op uit het HTML inputveld
    private GetInputdata(): { username: string; password: string } {
        const username: string = (this.view.querySelector("#inloggen") as HTMLInputElement).value;
        const password: string = (this.view.querySelector("#wachtwoord") as HTMLInputElement).value;
        return { username, password };
    }

    // Functie die ervoor zorgt dat een gebruiker succesvol wordt ingelogd
    public async onClickLogin(): Promise<void> {
        const { username, password } = this.GetInputdata(); // Retrieve user input

        if (username && password) {
            try {
                // Attempt login and get the user id
                const userId: number | null = await this.user.loginUser(username, password);

                if (userId !== null) {
                    // Store the username and user ID in sessionStorage
                    sessionStorage.setItem("username", username);
                    sessionStorage.setItem("User_id", userId.toString());

                    alert("Je bent succesvol ingelogd");
                    window.location.href = "index.html"; // Redirect to homepage
                }

                else {
                    alert("Er is geen account gevonden"); // No account found
                }
            }

            catch (error) {
                console.error("Er is een fout opgetreden bij het inloggen:", error);
            }
        }

        else {
            alert("Vul alle velden in."); // Input validation
        }
    }
};
