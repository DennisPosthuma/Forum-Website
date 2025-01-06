import { api } from "@hboictcloud/api";

export class Comment {
    private _post_id: number;
    private _comment_id: number;
    private _username: string;
    private _user_id: number;
    private _expertise: string;
    private _content: string;
    private _created_at: string;
    private _last_edited_at: string | null;

    public constructor(username: string, user_id: number, expertise: string, content: string, created_at: string, post_id: number, comment_id: number = 0, last_edited_at: string | null = null) {
        this._post_id = post_id;
        this._comment_id = comment_id;
        this._username = username;
        this._user_id = user_id;
        this._expertise = expertise;
        this._content = content;
        this._created_at = created_at;
        this._last_edited_at = last_edited_at;
    }

    // Getters en setters
    public get post_id(): number { return this._post_id; }
    public set post_id(post_id: number) { this._post_id = post_id; }

    public get comment_id(): number { return this._comment_id; }
    public set comment_id(comment_id: number) { this._comment_id = comment_id; }

    public get username(): string { return this._username; }
    public set username(username: string) { this._username = username; }

    public get user_id(): number { return this._user_id; }
    public set user_id(user_id: number) { this._user_id = user_id; }

    public get expertise(): string { return this._expertise; }
    public set expertise(expertise: string) { this._expertise = expertise; }

    public get content(): string { return this._content; }
    public set content(content: string) { this._content = content; }

    public get created_at(): string { return this._created_at; }
    public set created_at(created_at: string) { this._created_at = created_at; }

    public get last_edited_at(): string | null { return this._last_edited_at; }
    public set last_edited_at(last_edited_at: string | null) { this._last_edited_at = last_edited_at; }

    // Functie om een comment te maken
    public async createComment(username: string, user_id: number, expertise: string, content: string, created_at: string, post_id: number): Promise<boolean> {
        try {
            await api.queryDatabase("INSERT INTO comment (post_id, username, user_id, expertise, content, created_at) VALUES (?, ?, ?, ?, ?, ?)", post_id, username, user_id, expertise, content, created_at);
            return true;
        }
        catch (error) {
            console.error("Fout bij het maken van de comment:", error);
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

                const query: string = `UPDATE post SET commentCount = ${totalComments} WHERE post_id = ${post_id}`;
                const seven = await api.queryDatabase(query);
                console.log(seven);
            }
        }

        catch (error) {
            console.error("Fout bij het uitvoeren van de query:", error);
        }
    }

    // Functie om de comment bij te werken
    public async updateComment(comment_id: number, content: string, last_edited_at: string): Promise<boolean> {
        try {
            await api.queryDatabase(
                "UPDATE comment SET content = ?, last_edited_at = ? WHERE comment_id = ?",
                content, last_edited_at, comment_id
            );
            return true;
        }
        catch (error) {
            console.error("Fout bij het bijwerken van de comment:", error);
            return false;
        }
    }

    // Functie om alle comments voor een post op te halen
    public async getAllComments(post_id: number): Promise<{ comment_id: number; username: string; content: string; created_at: string; last_edited_at: string | null; expertise: string; user_id: number }[]> {
        try {
            const result: Array<{ comment_id: number; username: string; user_id: number; expertise: string; content: string; created_at: string; last_edited_at: string | null }> = await api.queryDatabase(
                "SELECT comment_id, username, user_id, expertise, content, created_at, last_edited_at FROM comment WHERE post_id = ? ORDER BY created_at DESC",
                post_id
            ) as Array<{ comment_id: number; username: string; user_id: number; expertise: string; content: string; created_at: string; last_edited_at: string | null }>;
            return result;
        }
        catch (error) {
            console.error("Fout bij het ophalen van de comments:", error);
            return [];
        }
    }

    // Functie om een comment te verwijderen
    public async deleteComment(comment_id: number): Promise<boolean> {
        try {
            await api.queryDatabase(
                "DELETE FROM comment WHERE comment_id = ?",
                comment_id
            );
            return true;
        }
        catch (error) {
            console.error("Fout bij het verwijderen van de comment:", error);
            return false;
        }
    }

    public async getCommentById(comment_id: number): Promise<Comment | null> {
        try {
            const result: Array<{ comment_id: number; username: string; user_id: number; expertise: string; content: string; created_at: string; last_edited_at: string | null }> = await api.queryDatabase(
                "SELECT comment_id, username, expertise, content, created_at, last_edited_at FROM comment WHERE comment_id = ?",
                comment_id
            ) as Array<{ comment_id: number; username: string; user_id: number; expertise: string; content: string; created_at: string; last_edited_at: string | null }>;

            if (result.length === 0) {
                return null; // Geen comment gevonden
            }

            const commentData: { comment_id: number; username: string; user_id: number; expertise: string; content: string; created_at: string; last_edited_at: string | null } = result[0]; // We verwachten slechts 1 resultaat
            return new Comment(
                commentData.username,
                commentData.user_id,
                commentData.expertise,
                commentData.content,
                commentData.created_at,
                0,
                commentData.comment_id,
                commentData.last_edited_at
            );
        }
        catch (error) {
            console.error("Fout bij het ophalen van de comment:", error);
            return null;
        }
    }

    // Verwijder alle reacties van een gebruiker
    public static async deleteUserComments(userId: number): Promise<void> {
        try {
            const queryResult: { affectedRows: number } | string | Array<unknown> = await api.queryDatabase("DELETE FROM comment WHERE user_id = ?", userId);

            if (typeof queryResult === "string" || Array.isArray(queryResult)) {
                throw new Error("Onverwacht resultaat type");
            }

            const result: { affectedRows: number } = queryResult;

            console.log(`${result.affectedRows} reacties verwijderd.`);
        }
        catch (error) {
            console.error("Fout bij het verwijderen van reacties:", error);
            throw error; // Her-gooi de fout zodat hij kan worden afgehandeld in de controller
        }
    }

    public static generateTimestamp(): string {
        const timestamp: Date = new Date();
        const year: number = timestamp.getFullYear();
        const month: string = String(timestamp.getMonth() + 1).padStart(2, "0");
        const day: string = String(timestamp.getDate()).padStart(2, "0");
        const hours: string = String(timestamp.getHours()).padStart(2, "0");
        const minutes: string = String(timestamp.getMinutes()).padStart(2, "0");
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    }
}
