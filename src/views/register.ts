import { RegisterController } from "../controllers/RegisterController";
import "../hicConfig";

function app(): void {
    const view: HTMLElement = document.querySelector("#registratieVelden") as HTMLElement;
    const registerController: RegisterController = new RegisterController(view);

    // Roep onClickRegister aan om de registratie functionaliteit in te schakelen
    registerController.onClickRegister();
}

app();
