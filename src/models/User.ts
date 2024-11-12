// TODO: Zie ./docs/technical/classdiagram.md voor de invulling van dit bestand!
public class User {
   private _username: string;
   private _password: string;
   private _email: string;
   private _id: number;


constructor(username: string, password: string, email: string, id: number) {
    this._username = username;
    this._password = password;
    this._email = email;
    this._id = id;
}

// CRUD
async doesUserExistsForEmail(email: string): Promise<boolean | undefined>
async doesUserExistForUsername(password: string): Promise<boolean|undefined>
async getUserById(id: number): Promise<boolean | undefined>
async getUserByEmailAndPassword(email: string, password: string): Promise<User| undefined>
async create(): Promise<boolean>
async update(): Promise<boolean>
async delete(): Promise<boolean>

// getters en setters
get id(): number
get email(): string
set email(email: string)
get password(): string
set password(password: string)
get username(): string
set username(username: string)

