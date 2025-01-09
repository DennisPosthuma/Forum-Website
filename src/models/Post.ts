import { api } from "@hboictcloud/api";

interface NonQueryResult {
    /** Number of rows affected by an INSERT-, UPDATE-, or DELETE-query. */
    affectedRows: number;
    /** Number of rows actually changed by an UPDATE-query */
    changedRows: number;
    /** Id of the last inserted row by an INSERT-query */
    insertId: number;
}

export class Post {
    private _post_id: number;
    private _username: string;
    private _user_id: number;
    private _title: string;
    private _content: string;
    private _codesnippet: string;
    private _created_at: string;
    private _commentCount: number;
    public static post_id: number;

    public constructor(username: string, user_id: number = 0, title: string, content: string, codesnippet: string, created_at: string, commentCount: number = 0, post_id: number = 0) {
        this._post_id = post_id;
        this._username = username;
        this._user_id = user_id;
        this._title = title;
        this._content = content;
        this._codesnippet = codesnippet;
        this._created_at = created_at;
        this._commentCount = commentCount;
    }

    // Getters en setters
    public get post_id(): number { return this._post_id; }
    public set post_id(post_id: number) { this._post_id = post_id; }

    public get username(): string { return this._username; }
    public set username(username: string) { this._username = username; }

    public get user_id(): number { return this._user_id; }
    public set user_id(user_id: number) { this._user_id = user_id; }

    public get title(): string { return this._title; }
    public set title(title: string) { this._title = title; }

    public get content(): string { return this._content; }
    public set content(content: string) { this._content = content; }

    public get codesnippet(): string { return this._codesnippet; }
    public set codesnippet(codesnippet: string) { this._codesnippet = codesnippet; }

    public get created_at(): string { return this._created_at; }
    public set created_at(created_at: string) { this._created_at = created_at; }

    public get commentCount(): number { return this._commentCount; }
    public set commentCount(commentCount: number) { this._commentCount = commentCount; }

    public async createPost(username: string, user_id: number = 0, title: string, content: string, codesnippet: string, created_at: string, commentCount: number): Promise<number | boolean> {
        try {
            const result: NonQueryResult = await api.queryDatabase("INSERT INTO post (username, user_id, title, content, codesnippet, created_at, commentCount) VALUES (?, ?, ?, ?, ?, ?, ?)",
                username,
                user_id, title,
                content,
                codesnippet,
                created_at,
                commentCount) as NonQueryResult;
            return result.insertId && result.affectedRows > 0;
        }

        catch (error) {
            console.error("Fout bij het maken van de post:", error);
            return false;
        }
    }

    public async detailpageplace(postId: number): Promise<Array<{ username: string; user_id: number; title: string; content: string; codesnippet: string; created_at: string; commentCount: number }>> {
        try {
            const result: Array<{ username: string; user_id: number; title: string; content: string; codesnippet: string; created_at: string; commentCount: number }> = await api.queryDatabase("SELECT username, user_id, title, content, codesnippet, created_at, commentCount FROM post WHERE post_id = ?", postId) as Array<{ username: string; user_id: number; title: string; content: string; codesnippet: string; created_at: string; commentCount: number }>;

            if (typeof result === "string" || !Array.isArray(result)) {
                throw new Error("Unexpected result from database query");
            }

            if (result.length !== 0) {
                return result;
            }

            console.log(result);
            return [];
        }
        catch (error) {
            console.error("Fout bij het ophalen van de post details:", error);
            return [];
        }
    }

    public async placePost(
        username: string,
        user_id: number,
        title: string,
        created_at: string,
        commentCount: number
    ): Promise<Array<{ post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number }>> {
        try {
            const result: Array<{ post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number }> = await api.queryDatabase(
                "SELECT post_id, username, user_id, title, created_at, commentCount FROM post ORDER BY created_at DESC",
                username,
                user_id,
                title,
                created_at,
                commentCount
            ) as Array<{ post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number }>;

            if (result.length !== 0) {
                return result;
            }

            console.log(result);
            return [];
        }

        catch (error) {
            console.error("Inloggen niet gelukt.", error);
            return [];
        }
    }

    public async filterPost(
        user_ids: number[]
    ): Promise<Array<{ post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number }>> {
        try {
            const placeholders: string = user_ids.map(() => "?").join(", ");
            const query: string = `SELECT post_id, username, user_id, title, created_at, commentCount FROM post WHERE user_id IN (${placeholders}) ORDER BY created_at DESC`;

            const result: {
                post_id: number;
                username: string;
                user_id: number;
                title: string;
                created_at: string;
                commentCount: number;
            }[] = await api.queryDatabase(
                query,
                ...user_ids
            ) as Array<{ post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number }>;

            return result.length !== 0 ? result : [];
        }
        catch (error) {
            console.error("Failed to retrieve posts.", error);
            return [];
        }
    }

    public static async deleteUserPosts(userId: number): Promise<void> {
        try {
            const queryResult: { affectedRows: number } | string | Array<unknown> = await api.queryDatabase("DELETE FROM post WHERE user_id = ?", userId);

            if (typeof queryResult === "string" || Array.isArray(queryResult)) {
                throw new Error("Onverwacht resultaat type");
            }

            const result: { affectedRows: number } = queryResult;

            console.log(`${result.affectedRows} posts verwijderd.`);
        }
        catch (error) {
            console.error("Fout bij het verwijderen van posts:", error);
            throw error;
        }
    }

    public async filtercommentPost(): Promise<
        Array<{ post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number }>
    > {
        try {
        // Query om alleen posts met minstens 1 opmerking op te halen
            const query: string = `
            SELECT post_id, username, user_id, title, created_at, commentCount 
            FROM post 
            WHERE commentCount >= 1 
            ORDER BY created_at DESC
        `;

            // Voer de query uit zonder parameters, aangezien we altijd dezelfde filter toepassen
            const result: Array<{
                post_id: number;
                username: string;
                user_id: number;
                title: string;
                created_at: string;
                commentCount: number;
            }> = await api.queryDatabase(query) as Array<{
                post_id: number;
                username: string;
                user_id: number;
                title: string;
                created_at: string;
                commentCount: number;
            }>;

            // Controleer of er resultaten zijn en retourneer deze
            return result.length !== 0 ? result : [];
        }
        catch (error) {
            console.error("Fout bij het ophalen van posts met minstens 1 opmerking:", error);
            return [];
        }
    }

    public async getAllPosts(): Promise<
        { post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number }[]
    > {
        try {
            const result: {
                post_id: number;
                username: string;
                user_id: number;
                title: string;
                created_at: string;
                commentCount: number;
            }[] = await api.queryDatabase(
                "SELECT post_id, username, user_id, title, created_at, commentCount FROM post"
            ) as Array<{ post_id: number; username: string; user_id: number; title: string; created_at: string; commentCount: number }>;

            return result;
        }

        catch (error) {
            console.error("Fout bij het ophalen van de posts:", error);
            return [];
        }
    }
}
