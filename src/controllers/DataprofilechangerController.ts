import "../hicConfig";
import { User } from "../models/User";

export class DataprofilechangerController {
    public view: HTMLElement;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "", "", "", "");
    }

    // Haalt de ingevoerde waarden op uit het HTML inputveld
    private GetInputdata(): { username: string; email: string; birthdate: string; expertise: string; years_experience: string } {
        const username: string = (this.view.querySelector("#gebruikerdenaamvan") as HTMLInputElement).value;
        const email: string = (this.view.querySelector("#emailadresjewijzig") as HTMLInputElement).value;
        const birthdate: string = (this.view.querySelector("#geboortedatumpjewijzig") as HTMLInputElement).value || "onbekend";
        const expertise: string = (this.view.querySelector("#expertisewijzig") as HTMLInputElement).value || "onbekend";
        const years_experience: string = (this.view.querySelector("#ervaringsjarenwijzig") as HTMLInputElement).value || "onbekend";

        // Log the values to check their correctness
        console.log({ "Wat ik ingevoerd heb": username, email, birthdate, expertise, years_experience });

        return { username, email, birthdate, expertise, years_experience };
    }

    // Functie die ervoor zorgt dat een gebruiker succesvol wordt ingelogd
    public async onClickChangeData(): Promise<void> {
        // Verkrijg de gegevens uit de invoervelden
        const { username, email, birthdate, expertise, years_experience } = this.GetInputdata();

        // Haal het Gebruiker id op uit de sessionStorage en zet het om naar een getal
        const idgebruiker: string = sessionStorage.getItem("User_id") ?? "";
        console.log("Dit is de id: ", idgebruiker);

        // Zet de waarde om naar een getal
        const id: number = Number(idgebruiker);
        console.log(id);

        try {
            const olduser: User | null = await this.user.getUserById(id);

            const newUser: User = new User(username, olduser!.password, email, birthdate, expertise, years_experience, id);
            console.log("newUser dat is", newUser);

            // Roep de updateProfile functie aan met de id en de andere gegevens
            await this.user.updateProfile(newUser.username, newUser.email, newUser.birthdate, newUser.expertise, newUser.years_experience, id);

            // Als de update succesvol is
            console.log("Profiel bijwerken succesvol.");
            alert("Je profiel is succesvol bijgewerkt.");
            sessionStorage.setItem("username", username);
        }

        catch (error) {
            // Foutafhandeling
            console.error("Er is een fout opgetreden bij het bijwerken:", error);
            alert("Er is een fout opgetreden. Probeer het opnieuw.");
        }
    }
};
