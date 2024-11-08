import { Bannercontroller } from "../controllers/Logincontroller";

function app(): void {
    const view: HTMLElement = document.querySelector("#banner-container") as HTMLElement;
    const bannercontroller: Bannercontroller = new Bannercontroller(view);
    bannercontroller.render();
}



app();
