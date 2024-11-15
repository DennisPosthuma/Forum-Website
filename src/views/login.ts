import { LoginController } from "../controllers/Logincontroller";
import "../hicConfig";
const view: HTMLElement = document.querySelector("#inloggegevens") as HTMLElement;

document.getElementById("loginknopje")?.addEventListener("click", async () => {
    const loginController: LoginController = new LoginController(view);
    await loginController.onClickLogin();
});
