import { api } from "@hboictcloud/api";
import { Post } from "./Post";
import { Comment } from "./Comment";

export class User {
    private _id: number;
    private _profilepicture: string;
    private _username: string;
    private _password: string;
    private _email: string;
    private _birthdate: string;
    private _expertise: string;
    private _years_experience: string;

    public constructor(profilepicture: string, username: string, password: string, email: string, birthdate: string, expertise: string, years_experience: string, id: number = 0) {
        this._id = id;
        this._profilepicture = profilepicture;
        this._username = username;
        this._password = password;
        this._email = email;
        this._birthdate = birthdate;
        this._expertise = expertise;
        this._years_experience = years_experience;
    }

    // Getters en setters
    public get id(): number { return this._id; }
    public set id(id: number) { this._id = id; }

    public get profilepicture(): string { return this._profilepicture; }
    public set profilepicture(profilepicture: string) { this._profilepicture = profilepicture; }

    public get username(): string { return this._username; }
    public set username(username: string) { this._username = username; }

    public get password(): string { return this._password; }
    public set password(password: string) { this._password = password; }

    public get email(): string { return this._email; }
    public set email(email: string) { this._email = email; }

    public get birthdate(): string { return this._birthdate; }
    public set birthdate(birthdate: string) { this._birthdate = birthdate; }

    public get expertise(): string { return this._expertise; }
    public set expertise(expertise: string) { this._expertise = expertise; }

    public get years_experience(): string { return this._years_experience; }
    public set years_experience(years_experience: string) { this._years_experience = years_experience; }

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

    public async createUser(profilepicture: string, username: string, password: string, email: string, birthdate: string, expertise: string, years_experience: string): Promise<boolean> {
        try {
            // Correct aantal placeholders
            const result: Array<unknown> = await api.queryDatabase(
                "INSERT INTO user (profilepicture, username, password, email, birthdate, expertise, years_experience) VALUES (?, ?, ?, ?, ?, ?)",
                profilepicture,
                username,
                password,
                email,
                birthdate,
                expertise,
                years_experience
            ) as Array<unknown>;

            console.log("Gebruiker aangemaakt:", result);
            return true;
        }
        catch (error) {
            console.error("Fout bij het maken van gebruiker:", error);
            return false;
        }
    }

    public async updateUser(id: number, username: string, password: string, email: string): Promise<boolean> {
        try {
            const result: Array<unknown> = await api.queryDatabase("UPDATE user SET username = ?, password = ?, email = ? WHERE id = ?", id, username, password, email) as Array<unknown>;
            console.log(result);
            return true;
        }
        catch (error) {
            console.error("Fout bij het bijwerken van gebruiker:", error);
            return false;
        }
    }

    public static async deleteUser(userID: number, username: string): Promise <boolean> {
        try {
            const result: unknown = await api.queryDatabase(
                "DELETE FROM user WHERE id = ? AND username = ?"
                , userID, username
            );
            return result !== null;
        }
        catch (error) {
            console.log("Er is iets fout gegaan", error);
            return false;
        }
    }

    public async loginUser(username: string, password: string): Promise<number | null> {
        try {
            // Haal de gebruiker op uit de database op basis van de gebruikersnaam
            const login: Array<{ user_id: number; password: string }> = await api.queryDatabase(
                "SELECT user_id, password FROM user WHERE username = ?",
                username
            ) as Array<{ user_id: number; password: string }>;

            if (login.length === 0) {
                console.log("Geen gebruiker gevonden voor de opgegeven gebruikersnaam.");
                return null;
            }

            console.log("Gevonden gebruiker:", login[0]);

            // Vergelijk het ingevoerde wachtwoord met de platte tekst wachtwoord in de database
            if (password === login[0].password) {
                console.log("Login succesvol:", login[0]);
                return login[0].user_id;
            }
            else {
                console.log("Wachtwoord komt niet overeen.");
                return null;
            }
        }
        catch (error) {
            console.error("Inloggen niet gelukt:", error);
            return null;
        }
    }

    public static fromSessionStorage(): User | null {
        const username: string | null = sessionStorage.getItem("username");
        const id: string | null = sessionStorage.getItem("userId");
        if (username && id) {
            return new User(username, "", "", "", "", "", "", Number(id));
        }
        return null;
    }

    public async userdataforfieldsprofilepage(id: string): Promise<Array<{ id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }>> {
        try {
        // Haal de postdetails op met alleen het postId
            const userdataforpage: Array<{ id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }> = await api.queryDatabase("SELECT user_id, profilepicture, username, email, birthdate, expertise, years_experience FROM user WHERE user_id = ?", id) as Array<{ id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }>;
            console.log("Dit is de gebruikersdata", userdataforpage);
            return userdataforpage;
        }

        catch (error) {
            console.error("Fout bij het ophalen van de post details:", error);
            return [];
        }
    }

    public async updateProfile(profilepicture: string, username: string, email: string, birthdate: string, expertise: string, years_experience: string, id: number): Promise<Array<{ username: string; email: string; birthdate: string; expertise: string; years_experience: string; id: number }>> {
        try {
            console.log("Input values:", { id, username, email, birthdate, expertise, years_experience });

            const updatedprofileinfo: Array<{ profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string; id: number }> = await api.queryDatabase(
                "UPDATE user SET profilepicture = ?, username = ?, email = ?, birthdate = ?, expertise = ?, years_experience = ? WHERE user_id = ?",
                profilepicture, username, email, birthdate, expertise, years_experience, id
            ) as Array<{ profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string; id: number }>;

            console.log(updatedprofileinfo);
            return updatedprofileinfo;
        }
        catch (error) {
            console.error("Fout bij het bijwerken van gebruiker:", error);
            return [];
        }
    }

    public async getUserById(id: number): Promise<User | null> {
        try {
            const result: Array<{ id: number; profilepicture: string; username: string; password: string; email: string; birthdate: string; expertise: string; years_experience: string }> = await api.queryDatabase(
                "SELECT * FROM user WHERE user_id = ?",
                id
            ) as Array<{ id: number; profilepicture: string; username: string; password: string; email: string; birthdate: string; expertise: string; years_experience: string }>;

            if (result.length === 0) {
                return null; // Geen comment gevonden
            }

            const userData: { id: number; profilepicture: string; username: string; password: string; email: string; birthdate: string; expertise: string; years_experience: string } = result[0]; // We verwachten slechts 1 resultaat
            return new User(
                userData.profilepicture,
                userData.username,
                userData.password,
                userData.email,
                userData.birthdate,
                userData.expertise,
                userData.years_experience,
                userData.id
            );
        }

        catch (error) {
            console.error("Fout bij het ophalen van de user:", error);
            return null;
        }
    }

    public static async deleteUserById(userId: number): Promise<void> {
        try {
            // Verwijder eerst gerelateerde gegevens van de gebruiker (bijvoorbeeld posts en reacties)
            await Post.deleteUserPosts(userId);
            await Comment.deleteUserComments(userId);

            // Verwijder de gebruiker zelf
            const result: { affectedRows: number } | string | Array<unknown> = await api.queryDatabase("DELETE FROM user WHERE user_id = ?", userId);

            if (typeof result === "string" || Array.isArray(result)) {
                throw new Error("Onverwacht resultaat type");
            }

            if (result.affectedRows === 0) {
                throw new Error("Gebruiker niet gevonden of al verwijderd.");
            }

            console.log("Gebruiker succesvol verwijderd.");
        }
        catch (error) {
            console.error("Fout bij het verwijderen van de gebruiker:", error);
            throw error; // Her-gooi de fout zodat hij kan worden afgehandeld in de controller
        }
    }

    public async getUserExpertise(expertise: string): Promise<Array<{ id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }>> {
        try {
            const result: Array<{ id: number; profilepicture: string; username: string; password: string; email: string; birthdate: string; expertise: string; years_experience: string }> = await api.queryDatabase(
                "SELECT * FROM user WHERE expertise = ?", expertise
            ) as Array<{ id: number; profilepicture: string; username: string; password: string; email: string; birthdate: string; expertise: string; years_experience: string }>;

            if (result.length === 0) {
                return result; // No users found, return empty array
            }
            return result; // Return the result array if users are found
        }

        catch (error) {
            console.error("Fout bij het ophalen van de user:", error);
            return []; // Return an empty array in case of an error
        }
    }
}
