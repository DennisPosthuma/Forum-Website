import { api } from "@hboictcloud/api";

export class Comment {
    private _post_id: number;
    private _comment_id: number;
    private _username: string;
    private _content: string;
    private _created_at: string;

    public constructor(username: string, content: string, created_at: string, post_id: number, comment_id: number = 0) {
        this._post_id = post_id;
        this._comment_id = comment_id;
        this._username = username;
        this._content = content;
        this._created_at = created_at;
    }

    // Getters en setters
    public get post_id(): number { return this._post_id; }
    public set post_id(post_id: number) { this._post_id = post_id; }

    public get comment_id(): number { return this._comment_id; }
    public set comment_id(comment_id: number) { this._comment_id = comment_id; }

    public get username(): string { return this._username; }
    public set username(username: string) { this._username = username; }

    public get content(): string { return this._content; }
    public set content(content: string) { this._content = content; }

    public get created_at(): string { return this._created_at; }
    public set created_at(created_at: string) { this._created_at = created_at; }

    public async createComment(username: string, content: string, created_at: string, post_id: number): Promise<boolean> {
        try {
            const result: Array<unknown> = await api.queryDatabase("INSERT INTO comment (post_id, username, content, created_at) VALUES (?, ?, ?, ?)", post_id, username, content, created_at) as Array<unknown>;
            console.log(result);
            return true;
        }

        catch (error) {
            console.error("Fout bij het maken van de post:", error);
            return false;
        }
    }

    public async getTotalComments(post_id: number): Promise<number> {
        try {
            const result: Array<{ comment_count: number }> = await api.queryDatabase(
                "SELECT COUNT(comment_id) AS comment_count FROM comment WHERE post_id = ?",
                [post_id]
            );

            const totalComments: number = result.length > 0 ? result[0].comment_count : 0;

            console.log("Aantal reacties opgehaald:", totalComments);

            if (totalComments >= 0) {
                console.log(`UPDATE post SET commentCount = ${totalComments} WHERE post_id = ${post_id}`);
                console.log("Type of totalComments:", typeof totalComments, "Value:", totalComments);
                console.log("Type of post_id:", typeof post_id, "Value:", post_id);

                const query: string = "UPDATE post SET commentCount = ? WHERE post_id = ?";
                const updateResult: unknown = await api.queryDatabase(query, [totalComments, post_id]);

                if (updateResult) {
                    console.log("Post succesvol bijgewerkt.");
                }
                else {
                    console.log("Fout bij het bijwerken van de post.");
                }
            }

            return totalComments;
        }
        catch (error) {
            console.error("Fout bij ophalen of bijwerken van reacties:", error);
            return 0;
        }
    }

    public async updateComment(post_id: number, username: string, comment_id: number, content: string, created_at: string): Promise<boolean> {
        try {
            const result: Array<unknown> = await api.queryDatabase("UPDATE comment SET username = ?, comment_id = ?, post_id = ?, content = ?, created_at = ? WHERE comment_id = ?", username, comment_id, post_id, content, created_at, comment_id) as Array<unknown>;
            console.log(result);
            return true;
        }

        catch (error) {
            console.error("Fout bij het bijwerken van de post:", error);
            return false;
        }
    }

    public async getAllComments(post_id: number): Promise<Array<{ username: string; content: string; created_at: string }>> {
        try {
            const result: Array<{ username: string; content: string; created_at: string }> = await api.queryDatabase(
                "SELECT username, content, created_at FROM comment WHERE post_id = ? ORDER BY created_at DESC",
                post_id
            ) as Array<{ username: string; content: string; created_at: string }>;

            return result;
        }
        catch (error) {
            console.error("Fout bij het ophalen van de comments:", error);
            return [];
        }
    }
}
