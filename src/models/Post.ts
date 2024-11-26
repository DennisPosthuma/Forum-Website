import { api } from "@hboictcloud/api";

export class Post {
    private _post_id: number;
    private _username: string;
    private _title: string;
    private _content: string;
    private _codesnippet: string;
    private _created_at: string;

    public constructor(username: string, title: string, content: string, codesnippet: string, created_at: string, post_id: number = 0) {
        this._post_id = post_id;
        this._username = username;
        this._title = title;
        this._content = content;
        this._codesnippet = codesnippet;
        this._created_at = created_at;
    }

    // Getters en setters
    public get post_id(): number { return this._post_id; }
    public set post_id(post_id: number) { this._post_id = post_id; }

    public get username(): string { return this._username; }
    public set username(username: string) { this._username = username; }

    public get title(): string { return this._title; }
    public set title(title: string) { this._title = title; }

    public get content(): string { return this._content; }
    public set content(content: string) { this._content = content; }

    public get codesnippet(): string { return this._codesnippet; }
    public set codesnippet(codesnippet: string) { this._codesnippet = codesnippet; }

    public get created_at(): string { return this._created_at; }
    public set created_at(created_at: string) { this._created_at = created_at; }

    public async createPost(username: string, title: string, content: string, codesnippet: string, created_at: string): Promise<boolean> {
        try {
            // Maak een nieuwe post aan in de database
            const result: Array<unknown> = await api.queryDatabase("INSERT INTO post (username, title, content, codesnippet, created_at) VALUES (?, ?, ?, ?, ?)", username, title, content, codesnippet, created_at) as Array<unknown>;
            console.log(result);
            return true;
        }

        catch (error) {
            console.error("Fout bij het maken van de post:", error);
            return false;
        }
    }

    public async updatePost(post_id: number, username: string, title: string, content: string, codesnippet: string, created_at: string): Promise<boolean> {
        try {
            const result: Array<unknown> = await api.queryDatabase("UPDATE post SET username = ?, title = ?, content = ?, codesnippet = ?, WHERE post_id = ?", username, title, content, codesnippet, created_at, post_id) as Array<unknown>;
            console.log(result);
            return true;
        }
        catch (error) {
            console.error("Fout bij het bijwerken van de post:", error);
            return false;
        }
    }
}
