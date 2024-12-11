import { DataprofilechangerController } from "../controllers/DataprofilechangerController";
import "../hicConfig";
const view: HTMLElement = document.querySelector("#wijzingvangegevens") as HTMLElement;

document.getElementById("wijzigingsknopje")?.addEventListener("click", async () => {
    const dataprofilechangerController: DataprofilechangerController = new DataprofilechangerController(view);
    await dataprofilechangerController.onClickChangeData();
});
