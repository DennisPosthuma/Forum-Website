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
        const expertisefilterinfo: { expertise: string } = this.GetInputdata();

        if (expertisefilterinfo.expertise.trim() !== "") {
            const userDetails: { user_id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }[] = await this.user.getUserExpertise(expertisefilterinfo.expertise);

            if (userDetails.length > 0) {
                const user_ids: number[] = userDetails.map(user => user.user_id);

                const postDetails: { post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number }[] = await this.post.filterPost(user_ids);
                console.log(postDetails);
            }

            else {
                console.log("Geen gebruikers gevonden voor de opgegeven expertise.");
            }
        }

        else {
            const userDetails: { username: string; email: string; birthdate: string; expertise: string; years_experience: string }[] = await this.user.getUserExpertise("");

            console.log(userDetails);
        }
    }
}
