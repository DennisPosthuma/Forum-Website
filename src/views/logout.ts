import { LogoutController } from "../controllers/LogoutController";
import "../hicConfig";
const view: HTMLElement = document.querySelector("#inloggegevens") as HTMLElement;

document.getElementById("logout_button")?.addEventListener("click", () => {
    const logoutController: LogoutController = new LogoutController(view);
    logoutController.onClickLogout();
});
