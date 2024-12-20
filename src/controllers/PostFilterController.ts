import "../hicConfig";
import { Post } from "../models/Post";
import { User } from "../models/User";

export class PostfilterController {
    public view: HTMLElement;
    public post: Post;
    public user: User;

    public constructor(view: HTMLElement) {
        this.view = view;
        this.post = new Post("", 0, "", "", "", "", 0);
        this.user = new User("", "", "", "", "", "", "");
    }

    private GetInputdata(): { expertise: string } {
        const expertise: string = (this.view.querySelector("#searchbar") as HTMLInputElement).value;
        console.log(expertise);
        return { expertise };
    }

    public async FilterPosts(): Promise<void> {
        // Verkrijg de ingevoerde waarde in de zoekbalk
        const expertisefilterinfo: { expertise: string } = this.GetInputdata();

        // Controleer of er een zoekterm is ingevoerd
        if (expertisefilterinfo.expertise.trim() !== "") {
            // Pas de zoekterm toe in de databasequery
            const postDetails: { username: string; email: string; birthdate: string; expertise: string; years_experience: string }[] = await this.user.getUserExpertise(expertisefilterinfo.expertise);

            // Doen iets met postDetails, zoals het weergeven van de gefilterde resultaten
            console.log(postDetails);
        }

        else {
            // Als er geen zoekterm is, haal dan alle gegevens op zonder filter
            const postDetails: { username: string; email: string; birthdate: string; expertise: string; years_experience: string }[] = await this.user.getUserExpertise("");

            // Doen iets met postDetails, zoals het weergeven van alle resultaten
            console.log(postDetails);
        }
    }
}
