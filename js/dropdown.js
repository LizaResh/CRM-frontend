import { mask, removeMask } from "./mask.js";

export function getDropdown(dropdown, btn, contactsWrap) {
  const topText = dropdown.querySelector('.dropdown__text');
  const links = dropdown.querySelectorAll('.dropdown__link');

  btn.addEventListener('click', () => {
    const drops = document.querySelectorAll('.dropdown');

    drops.forEach(el => {
      if (el !== dropdown) {
        el.classList.remove('dropdown--active');
      }
    });

    dropdown.classList.toggle('dropdown--active');
  });

  links.forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();

      topText.textContent = el.textContent;
      dropdown.classList.remove('dropdown--active');

      contactsWrap.querySelector('.popup-contacts__input').value = '';

      const currentInput = dropdown.parentNode.querySelector('.popup-contacts__input');
      const parent = currentInput.closest('.input-parent');

      if (parent.classList.contains('error')) {
        parent.querySelector('.error-label').remove();
        parent.classList.remove('error');
      }

      if (topText.textContent === 'Vk' || topText.textContent === 'Facebook' || topText.textContent ===
        'Другое') {
        currentInput.setAttribute('type', 'text');
        removeMask(currentInput);
      } else if (topText.textContent === 'Телефон') {
        currentInput.setAttribute('type', 'tel');
        mask(currentInput);
      } else if (topText.textContent === 'Email') {
        currentInput.setAttribute('type', 'mail');
        removeMask(currentInput);
      }
    });
  });
}

