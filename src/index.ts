import { Bundle } from "../public/bundle";


const fillBundleButton = document.getElementById("fill-bundle-button") as HTMLButtonElement;
const drawFromBundleButton = document.getElementById("draw-bundle-button") as HTMLButtonElement;
const bundleOutput = document.getElementById("bundle-output") as HTMLLabelElement;
const itemCount = document.getElementById("item-count") as HTMLLabelElement;
const minRangeInput = document.getElementById("min-range") as HTMLInputElement;
const maxRangeInput = document.getElementById("max-range") as HTMLInputElement;

let bundle = new Bundle<number>(JSON.parse(localStorage.getItem("bundle") || "[]"));
itemCount.innerHTML = `Item Count: <strong>${bundle.size}</strong>`;
bundleOutput.innerHTML = localStorage.getItem("last-item") || "...";

fillBundleButton.onclick = () => {
    let inputArray: number[] = [];
    bundleOutput.innerHTML = "...";

    for (let i = +minRangeInput?.value; i <= +maxRangeInput?.value; i++) {
        inputArray.push(i);
    }

    bundle.fill(inputArray);
    itemCount.innerHTML = `Item Count: <strong>${bundle.size}</strong>`;
    localStorage.setItem("bundle", JSON.stringify(bundle.items));
}

drawFromBundleButton.onclick = () => {
    try {
        bundleOutput.innerHTML = `You Drew: <strong>${String(bundle.draw())}</strong>`;
        itemCount.innerHTML = `Item Count: <strong>${bundle.size}</strong>`;
    } catch (error) {
        bundleOutput.innerHTML = "...";
    }

    localStorage.setItem("bundle", JSON.stringify(bundle.items));
    localStorage.setItem("last-item", bundleOutput.innerHTML);
}