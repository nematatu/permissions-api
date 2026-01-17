import { setupCounter } from "./counter.ts";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div>
    <h1>地図を表示するデモ</h1>
  </div>
`;

setupCounter(document.querySelector<HTMLButtonElement>("#counter")!);
