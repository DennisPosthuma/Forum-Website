import "../hicConfig";
import { User } from "../models/User";

export class ProfiledataController {
    public view: HTMLElement;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "", "", "", "");
    }

    public async manageProfiledata(): Promise<void> {
        try {
            const username: string | null = sessionStorage.getItem("username");

            if (!username) {
                console.error("Geen username gevonden in sessionStorage.");
                return;
            }

            // Haal de postdetails op met postId
            const postDetails = await this.user.userdataforfieldsprofilepage(String(username));
            console.log("dit zijn de gebruikersdetails ", postDetails);

            // Controleer of postDetails niet leeg is en pak het eerste object
            if (postDetails.length > 0) {
                const user = postDetails[0]; // Extract the first post detail
                console.log("Postdetails:", user);

                // Update HTML elementen
                const naamvangebruikertje = document.getElementById("gebruiker");
                if (naamvangebruikertje) naamvangebruikertje.innerText = "Gebruikersnaam: " + user.username;

                const contentplaatsen = document.getElementById("mail");
                if (contentplaatsen) contentplaatsen.innerText = "Email: " + user.email;

                const geboortedatumplaatsen = document.getElementById("geboortedatum");
                if (geboortedatumplaatsen) geboortedatumplaatsen.innerText = "Geboortedatum: " + user.birthdate;

                const expertiseplaatsen = document.getElementById("expertise");
                if (expertiseplaatsen) expertiseplaatsen.innerText = "Expertise: " + user.expertise;

                const years_experienceplaatsen = document.getElementById("jaren-ervaring");
                if (years_experienceplaatsen) years_experienceplaatsen.innerText = "Aantal jaren ervaring: " + user.years_experience;

                const idtje: string = user.id.toString();
                sessionStorage.setItem("Gebruiker id: ", idtje);
            }
        }

        catch (error) {
            console.error("Fout bij het ophalen van de postdetails:", error);
        }
    }
}
