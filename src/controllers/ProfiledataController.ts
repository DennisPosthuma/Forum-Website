import "../hicConfig";
import { User } from "../models/User";

export class ProfiledataController {
    public view: HTMLElement;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "", "", "", "", "");
    }

    public async manageProfiledata(): Promise<void> {
        try {
            const id: string | null = sessionStorage.getItem("user_id");

            if (!id) {
                console.error("Geen username gevonden in sessionStorage.");
                return;
            }

            // Haal de postdetails op met postId
            const userDetails: { id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }[] = (await this.user.userdataforfieldsprofilepage(String(id))).map(user => ({
                id: user.user_id,
                profilepicture: user.profilepicture,
                username: user.username,
                email: user.email,
                birthdate: user.birthdate,
                expertise: user.expertise,
                years_experience: user.years_experience,
            }));
            console.log("dit zijn de gebruikersdetails ", userDetails);

            // Controleer of postDetails niet leeg is en pak het eerste object
            if (userDetails.length > 0) {
                const user: { id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string } = userDetails[0];
                console.log("Userdetails:", user);

                const profielplaatje: HTMLImageElement | null = document.getElementById("profielfotootje") as HTMLImageElement | null;

                if (profielplaatje) {
                    profielplaatje.src = user.profilepicture;
                    console.log("Dit is de URL: ", profielplaatje.src);
                }

                const naamvangebruikertje: HTMLElement | null = document.getElementById("gebruiker");
                if (naamvangebruikertje) naamvangebruikertje.innerText = "Gebruikersnaam: " + user.username;

                const contentplaatsen: HTMLElement | null = document.getElementById("mail");
                if (contentplaatsen) contentplaatsen.innerText = "Email: " + user.email;

                const geboortedatumplaatsen: HTMLElement | null = document.getElementById("geboortedatum");
                if (geboortedatumplaatsen) geboortedatumplaatsen.innerText = "Geboortedatum: " + user.birthdate;

                const expertiseplaatsen: HTMLElement | null = document.getElementById("expertisetje");
                if (expertiseplaatsen) expertiseplaatsen.innerText = "Expertise: " + user.expertise;

                const years_experienceplaatsen: HTMLElement | null = document.getElementById("jaren-ervaring");
                if (years_experienceplaatsen) years_experienceplaatsen.innerText = "Aantal jaren ervaring: " + user.years_experience;
            }
        }

        catch (error) {
            console.error("Fout bij het ophalen van de postdetails:", error);
        }
    }
}
