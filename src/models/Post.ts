import { api } from "@hboictcloud/api";

export class Post {
    private _post_id: number;
    private _user_id: string;
    private _title: string;
    private _content: string;
    private _created_at: string;

    public constructor(user_id: string, title: string, content: string, created_at: string, post_id: number = 0) {
        this._post_id = post_id;
        this._user_id = user_id;
        this._title = title;
        this._content = content;
        this._created_at = created_at;
    }

    // Getters en setters
    public get post_id(): number { return this._post_id; }
    public set post_id(post_id: number) { this._post_id = post_id; }

    public get user_id(): string { return this._user_id; }
    public set user_id(user_id: string) { this._user_id = user_id; }

    public get title(): string { return this._title; }
    public set title(title: string) { this._title = title; }

    public get content(): string { return this._content; }
    public set content(content: string) { this._content = content; }

    public get created_at(): string { return this._created_at; }
    public set created_at(created_at: string) { this._created_at = created_at; }

    public async createPost(user_id: string, title: string, content: string, created_at: string): Promise<boolean> {
        try {
            // Maak een nieuwe gebruiker aan in de database
            const result: Array<unknown> = await api.queryDatabase("INSERT INTO post (user_id, title, content, created_at) VALUES (?, ?, ?, ?)", user_id, title, content, created_at) as Array<unknown>;
            console.log(result);
            return true;
        }
        catch (error) {
            console.error("Fout bij het maken van de post:", error);
            return false;
        }
    }

    public async updatePost(post_id: number, user_id: string, title: string, content: string, created_at: string): Promise<boolean> {
        try {
            const result: Array<unknown> = await api.queryDatabase("UPDATE user SET username = ?, password = ?, email = ? WHERE post_id = ?", user_id, title, content, created_at, post_id) as Array<unknown>;
            console.log(result);
            return true;
        }
        catch (error) {
            console.error("Fout bij het bijwerken van de post:", error);
            return false;
        }
    }
}
