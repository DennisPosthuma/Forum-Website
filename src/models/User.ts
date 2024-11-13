import "../hicConfig";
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

    // CRUD
    // public async doesUserExistsForEmail(email: string): Promise<boolean | undefined>
    // public async doesUserExistForUsername(password: string): Promise<boolean|undefined>
    // public async getUserById(id: number): Promise<boolean | undefined>
    // public async getUserByEmailAndPassword(email: string, password: string): Promise<User | undefined>
    // public async create(): Promise<boolean>
    // pubic async update(): Promise<boolean>
    // public async delete(): Promise<boolean>

    // Getters en setters
    public get id(): number { return this._id; }
    public get username(): string { return this._username; }
    public set username(username: string) { this._username = username; }

    public get password(): string { return this._password; }
    public set password(password: string) { this._password = password; }

    public get email(): string { return this._email; }
    public set email(email: string) { this._email = email; }
}
<<<<<<< HEAD
=======

// CRUD
// async doesUserExistsForEmail(email: string): Promise<boolean | undefined>
// async doesUserExistForUsername(password: string): Promise<boolean|undefined>
// async getUserById(id: number): Promise<boolean | undefined>
// async getUserByEmailAndPassword(email: string, password: string): Promise<User | undefined>
// async create(): Promise<boolean>
// async update(): Promise<boolean>
// async delete(): Promise<boolean>
>>>>>>> 07113aeaaac67bd2dbb07803e7af8f01c99f9d52
