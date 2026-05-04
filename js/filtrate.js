export function filtration() {
  const popups = document.querySelectorAll('.popup');

  popups.forEach(popup => {
    if (popup) {
      const inputs = popup.querySelectorAll('.popup__input');

      inputs.forEach(input => {
        input.addEventListener("keypress", event => {
          const value = event.keyCode;
          if (!((value >= 1040 && value <= 1103) || event.key == ' ' || event.key == '-')) {
            event.preventDefault();
          }
        });

        input.addEventListener('blur', () => {
          let inputValue = input.value.trim().replace(/\s+/g, ' ').replace(/\-+/g, '-').trim();

          if (inputValue[0] === '-') {
            inputValue = '' + inputValue.slice(1);
          }

          if (inputValue[inputValue.length - 1] === '-') {
            inputValue = inputValue.slice(0, -1);
          }

          if (inputValue !== '') {
            input.value = inputValue[0].toUpperCase() + inputValue.substring(1).toLowerCase();
          }
        });
      });
    }
  });
}