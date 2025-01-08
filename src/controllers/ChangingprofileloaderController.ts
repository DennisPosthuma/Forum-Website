import "../hicConfig";
import { User } from "../models/User";

export class ProfilepagechangingloaderController {
    public view: HTMLElement;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.user = new User("", "", "", "", "", "", "");
    }

    public async loadProfiledata(): Promise<void> {
        try {
            const id: string | null = sessionStorage.getItem("user_id");

            if (!id) {
                console.error("Geen username gevonden in sessionStorage.");
                return;
            }

            // Haal de postdetails op met postId
            const postDetails: { id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }[] = (await this.user.userdataforfieldsprofilepage(String(id))).map(user => ({
                id: user.user_id,
                profilepicture: user.profilepicture,
                username: user.username,
                email: user.email,
                birthdate: user.birthdate,
                expertise: user.expertise,
                years_experience: user.years_experience,
            }));
            console.log("dit zijn de gebruikersdetails ", postDetails);

            // Controleer of postDetails niet leeg is en pak het eerste object
            if (postDetails.length > 0) {
                const user: {
                    id: number;
                    profilepicture: string;
                    username: string;
                    email: string;
                    birthdate: string;
                    expertise: string;
                    years_experience: string;
                } = postDetails[0];
                console.log("Postdetails:", user);

                const profielplaatjefoto: HTMLElement | null = document.getElementById("profielfotoinvullen");

                if (profielplaatjefoto) {
                    // Voeg profielfoto toe als <img> element
                    profielplaatjefoto.innerHTML = `<img src="${user.profilepicture}" alt="Profielfoto" style="width: 100%; height: auto; border-radius: 50%;">`;
                }

                // Update HTML elementen
                const naamvangebruikertje: HTMLInputElement = document.getElementById("gebruikerdenaamvan") as HTMLInputElement;
                if (user.username.trim().toLowerCase() === "onbekend") {
                    // Laat het veld leeg als de waarde "onbekend" is
                    naamvangebruikertje.value = "";
                }

                else {
                // Stel de waarde in als het niet "onbekend" is
                    naamvangebruikertje.value = user.username.toString();
                }

                const emailplaatsen: HTMLInputElement = document.getElementById("emailadresjewijzig") as HTMLInputElement;
                if (user.email.trim().toLowerCase() === "onbekend") {
                    // Laat het veld leeg als de waarde "onbekend" is
                    emailplaatsen.value = "";
                }

                else {
                // Stel de waarde in als het niet "onbekend" is
                    emailplaatsen.value = user.email.toString();
                }

                const geboortedatumplaatsen: HTMLInputElement = document.getElementById("geboortedatumpjewijzig") as HTMLInputElement;
                if (user.birthdate.trim().toLowerCase() === "onbekend") {
                    // Laat het veld leeg als de waarde "onbekend" is
                    geboortedatumplaatsen.value = "";
                }

                else {
                // Stel de waarde in als het niet "onbekend" is
                    geboortedatumplaatsen.value = user.birthdate.toString();
                }

                const expertiseplaatsen: HTMLInputElement = document.getElementById("expertisewijzig") as HTMLInputElement;
                if (user.expertise.trim().toLowerCase() === "onbekend") {
                    // Laat het veld leeg als de waarde "onbekend" is
                    expertiseplaatsen.value = "";
                }

                else {
                // Stel de waarde in als het niet "onbekend" is
                    expertiseplaatsen.value = user.expertise.toString();
                }

                const yearsExperienceInput: HTMLInputElement = document.getElementById("ervaringsjarenwijzig") as HTMLInputElement;
                if (user.years_experience.trim().toLowerCase() === "onbekend") {
                    // Laat het veld leeg als de waarde "onbekend" is
                    yearsExperienceInput.value = "";
                }

                else {
                // Stel de waarde in als het niet "onbekend" is
                    yearsExperienceInput.value = user.years_experience.toString();
                }
            }
        }

        catch (error) {
            console.error("Fout bij het ophalen van de postdetails:", error);
        }
    }
}
