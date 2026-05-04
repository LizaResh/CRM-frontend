export function mask(input) {
  if (document.querySelector('.popup.open')) {
    Inputmask("+7 (999) 999-99-99").mask(input);
  }
}

export function removeMask(input) {
  if (document.querySelector('.popup.open')) {
    Inputmask.remove(input);
  }
}