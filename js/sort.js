import { $headings } from "./vars.js";

export function sortById() {
  let arrow = $headings[0].querySelector('.table__arrow');
  arrow.classList.add('table__arrow--transform');
}