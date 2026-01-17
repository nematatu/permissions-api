import { setupCounter } from "./counter.ts";
import "./script/permission.ts"
import "./script/maps.ts"

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div>
    <h1>地図を表示するデモ</h1>
  </div>
`;

setupCounter(document.querySelector<HTMLButtonElement>("#counter")!);
