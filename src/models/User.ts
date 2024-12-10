import { api } from "@hboictcloud/api";

export class User {
    private _id: number;
    private _username: string;
    private _password: string;
    private _email: string;

    public constructor(username: string, password: string, email: string, id: number = 0) {
        this._id = id;
        this._username = username;
        this._password = password;
        this._email = email;
    }

    // Getters en setters
    public get id(): number { return this._id; }
    public set id(id: number) { this._id = id; }

    public get username(): string { return this._username; }
    public set username(username: string) { this._username = username; }

    public get password(): string { return this._password; }
    public set password(password: string) { this._password = password; }

    public get email(): string { return this._email; }
    public set email(email: string) { this._email = email; }

    // Methodes voor database-interactie
    public async doesUserExistByEmail(email: string): Promise<boolean> {
        try {
            // Controleer of de gebruiker bestaat via de e-mail in de database
            const result: Array<unknown> = await api.queryDatabase("SELECT * FROM user WHERE email = ?", email) as Array<unknown>;
            return result.length > 0;
        }
        catch (error) {
            console.error("Fout bij het controleren van de gebruiker:", error);
            return false;
        }
    }

    public async createUser(username: string, password: string, email: string): Promise<boolean> {
        try {
            // Maak een nieuwe gebruiker aan in de database
            const result: Array<unknown> = await api.queryDatabase("INSERT INTO user (username, password, email) VALUES (?, ?, ?)", username, password, email) as Array<unknown>;
            console.log(result);
            return true;
        }
        catch (error) {
            console.error("Fout bij het maken van gebruiker:", error);
            return false;
        }
    }

    public async updateUser(id: number, username: string, password: string, email: string): Promise<boolean> {
        try {
            const result: Array<unknown> = await api.queryDatabase("UPDATE user SET username = ?, password = ?, email = ? WHERE id = ?", username, password, email, id) as Array<unknown>;
            console.log(result);
            return true;
        }
        catch (error) {
            console.error("Fout bij het bijwerken van gebruiker:", error);
            return false;
        }
    }

    public async deleteUser(id: number): Promise<boolean> {
        try {
            const result: Array<unknown> = await api.queryDatabase("DELETE FROM user WHERE id = ?", id) as Array<unknown>;
            console.log(result);
            return true;
        }
        catch (error) {
            console.error("Fout bij het verwijderen van gebruiker:", error);
            return false;
        }
    }

    public async loginUser(username: string, password: string): Promise<boolean> {
        try {
            const login: Array<unknown> = await api.queryDatabase("SELECT * FROM user WHERE username = ? AND password = ?", username, password) as Array<unknown>;

            if (login.length === 0) {
                return false;
            }

            console.log(login);
            return true;
        }
        catch (error) {
            console.error("Inloggen niet gelukt.", error);
            return false;
        }
    }

    public static fromSessionStorage(): User | null {
        const username: string | null = sessionStorage.getItem("username");
        const id: string | null = sessionStorage.getItem("userId");
        if (username && id) {
            return new User(username, "", "", Number(id));
        }
        return null;
    }

    public async userdataforfieldsprofilepage(username: string): Promise<Array<{ username: string; password: string; email: string }>> {
        try {
        // Haal de postdetails op met alleen het postId
            const userdataforpage: Array<{ username: string; password: string; email: string }> = await api.queryDatabase("SELECT username, password, email FROM user WHERE username = ?", username) as Array<{ username: string; password: string; email: string }>;
            console.log("Dit is de gebruikersdata", userdataforpage);
            return userdataforpage;
        }

        catch (error) {
            console.error("Fout bij het ophalen van de post details:", error);
            return [];
        }
    }
}
