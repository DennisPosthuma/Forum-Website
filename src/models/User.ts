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
    public get username(): string { return this._username; }
    public set username(username: string) { this._username = username; }

    public get password(): string { return this._password; }
    public set password(password: string) { this._password = password; }

    public get email(): string { return this._email; }
    public set email(email: string) { this._email = email; }

    // Methodes voor database-interactie

    // Controleert of gebruiker al bestaat op basis van e-mail
    public static async doesUserExistByEmail(email: string): Promise<boolean> {
        try {
            const result: unknown = await api.queryDatabase(
                "SELECT * FROM user WHERE email = ?",
                [email]
            );

            // Controleer of er resultaten zijn
            if (result && Array.isArray(result) && result.length > 0) {
                return true;
            }
            return false;
        }
        catch (error) {
            console.error("Fout bij het controleren van de gebruiker:", error);
            return false;
        }
    }

    // maakt niewe gebruiker aanmaken
    public static async createUser(username: string, password: string, email: string): Promise<boolean> {
        try {
            const result: unknown = await api.queryDatabase(
                "INSERT INTO user (username, password, email) VALUES (?, ?, ?)",
                [username, password, email]
            );
            return result !== null;
        }
        catch (error) {
            console.error("Fout bij het maken van gebruiker:", error);
            return false;
        }
    }
}
