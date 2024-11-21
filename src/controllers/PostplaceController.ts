import "../hicConfig";
import { api } from "@hboictcloud/api";

export class PostplaceController {
    public constructor(private view: HTMLElement) {
        this.view = view;
    };

    public async postplacer(): Promise<void> {
        try {
            const result: Array<unknown> = await api.queryDatabase("SELECT username, title, created_at FROM post") as Array<unknown>;
            console.log(result);
        }

        catch (error) {
            console.log("Er is een fout opgetreden bij het registreren:", error);
        }
    }
};
