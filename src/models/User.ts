import { api } from "@hboictcloud/api";
import { Post } from "./Post";
import { Comment } from "./Comment";
import { NonQueryResult } from "@hboictcloud/api";

export class User {
    private _user_id: number;
    private _profilepicture: string;
    private _username: string;
    private _password: string;
    private _email: string;
    private _birthdate: string;
    private _expertise: string;
    private _years_experience: string;

    public constructor(profilepicture: string, username: string, password: string, email: string, birthdate: string, expertise: string, years_experience: string, user_id: number = 0) {
        this._user_id = user_id;
        this._profilepicture = profilepicture;
        this._username = username;
        this._password = password;
        this._email = email;
        this._birthdate = birthdate;
        this._expertise = expertise;
        this._years_experience = years_experience;
    }

    // Getters en setters
    public get user_id(): number { return this._user_id; }
    public set user_id(user_id: number) { this._user_id = user_id; }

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

    public static async doesUserExistByEmail(email: string): Promise<boolean> {
        try {
            const result: NonQueryResult = await api.queryDatabase("SELECT * FROM user WHERE email = ?", email);
            if (!Array.isArray(result)) {
                throw new Error("Unexpected result type");
            }
            return result.length > 0;
        }
        catch (error) {
            console.error("Fout bij het controleren van de gebruiker:", error);
            return false;
        }
    }

    public async createUser(
        profilepicture: string,
        username: string,
        password: string,
        email: string,
        birthdate: string,
        expertise: string,
        years_experience: string
    ): Promise<number | null> {
        try {
            const result: NonQueryResult = await api.queryDatabase(
                "INSERT INTO user (profilepicture, username, password, email, birthdate, expertise, years_experience) VALUES (?, ?, ?, ?, ?, ?, ?)",
                profilepicture,
                username,
                password,
                email,
                birthdate,
                expertise,
                years_experience
            );

            if (result && typeof result === "object" && "affectedRows" in result && "insertId" in result) {
                console.log("Resultaat van de query:", result);

                if ((result as { affectedRows: number }).affectedRows > 0) {
                    console.log(`Gebruiker succesvol aangemaakt met ID: ${(result as { insertId: number }).insertId}`);
                    return (result as { insertId: number }).insertId || null;
                }
            }
        }
        catch (error) {
            console.error("Fout bij het maken van gebruiker:", error);
            return null;
        }
        return null;
    }

    public async updateUser(user_id: number, username: string, password: string, email: string): Promise<boolean> {
        try {
            const result: NonQueryResult = await api.queryDatabase(
                "UPDATE user SET username = ?, password = ?, email = ? WHERE id = ?",
                username,
                password,
                email,
                user_id
            );
            if (result && typeof result === "object" && "changedRows" in result) {
                console.log(result);
                return (result as { changedRows: number }).changedRows > 0;
            }
            else {
                throw new Error("Query gaf een onverwacht resultaat terug.");
            }
        }
        catch (error) {
            console.error("Error updating user:", error);
            return false;
        }
    }

    public async deleteUser(userID: number, username: string): Promise <boolean> {
        try {
            const result: NonQueryResult = await api.queryDatabase(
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
            const login: Array<{ user_id: number; password: string }> = await api.queryDatabase(
                "SELECT user_id, password FROM user WHERE username = ?",
                username
            ) as Array<{ user_id: number; password: string }>;

            if (login.length === 0) {
                console.log("Geen gebruiker gevonden voor de opgegeven gebruikersnaam.");
                return null;
            }

            console.log("Gevonden gebruiker:", login[0]);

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

    public async userdataforfieldsprofilepage(user_id: string): Promise<Array<{ user_id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }>> {
        try {
        // Haal de postdetails op met alleen het postId
            const userdataforpage: Array<{ user_id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }> = await api.queryDatabase("SELECT user_id, profilepicture, username, email, birthdate, expertise, years_experience FROM user WHERE user_id = ?", user_id) as Array<{ user_id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }>;
            console.log("Dit is de gebruikersdata", userdataforpage);
            return userdataforpage;
        }

        catch (error) {
            console.error("Fout bij het ophalen van de post details:", error);
            return [];
        }
    }

    public async updateProfile(profilepicture: string, username: string, email: string, birthdate: string, expertise: string, years_experience: string, user_id: number): Promise<Array<{ username: string; email: string; birthdate: string; expertise: string; years_experience: string; user_id: number }>> {
        try {
            console.log("Input values:", { user_id, username, email, birthdate, expertise, years_experience });

            const updatedprofileinfo: Array<{ profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string; user_id: number }> = await api.queryDatabase(
                "UPDATE user SET profilepicture = ?, username = ?, email = ?, birthdate = ?, expertise = ?, years_experience = ? WHERE user_id = ?",
                profilepicture, username, email, birthdate, expertise, years_experience, user_id
            ) as Array<{ profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string; user_id: number }>;

            console.log(updatedprofileinfo);
            return updatedprofileinfo;
        }
        catch (error) {
            console.error("Fout bij het bijwerken van gebruiker:", error);
            return [];
        }
    }

    public async getUserById(user_id: number): Promise<User | null> {
        try {
            const result: Array<{ user_id: number; profilepicture: string; username: string; password: string; email: string; birthdate: string; expertise: string; years_experience: string }> = await api.queryDatabase(
                "SELECT * FROM user WHERE user_id = ?",
                user_id
            ) as Array<{ user_id: number; profilepicture: string; username: string; password: string; email: string; birthdate: string; expertise: string; years_experience: string }>;

            if (result.length === 0) {
                return null;
            }

            const userData: { user_id: number; profilepicture: string; username: string; password: string; email: string; birthdate: string; expertise: string; years_experience: string } = result[0]; // We verwachten slechts 1 resultaat
            return new User(
                userData.profilepicture,
                userData.username,
                userData.password,
                userData.email,
                userData.birthdate,
                userData.expertise,
                userData.years_experience,
                userData.user_id
            );
        }

        catch (error) {
            console.error("Fout bij het ophalen van de user:", error);
            return null;
        }
    }

    public static async deleteUserById(userId: number): Promise<void> {
        try {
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
            throw error;
        }
    }

    public async getUserExpertise(expertise: string): Promise<Array<{ user_id: number; profilepicture: string; username: string; email: string; birthdate: string; expertise: string; years_experience: string }>> {
        try {
            const result: Array<{ user_id: number; profilepicture: string; username: string; password: string; email: string; birthdate: string; expertise: string; years_experience: string }> = await api.queryDatabase(
                "SELECT * FROM user WHERE expertise LIKE ?", expertise + "%"
            ) as Array<{ user_id: number; profilepicture: string; username: string; password: string; email: string; birthdate: string; expertise: string; years_experience: string }>;

            if (result.length === 0) {
                return result;
            }
            return result;
        }

        catch (error) {
            console.error("Fout bij het ophalen van de user:", error);
            return [];
        }
    }
}
