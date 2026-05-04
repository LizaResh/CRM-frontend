import { mask, removeMask } from "./mask.js";
import { getDropdown } from "./dropdown.js";
import { contacts } from "./vars.js";

export function createNewContacts() {
  const btns = document.querySelectorAll('.popup-add');

  btns.forEach(btn => {
    btn.addEventListener('click', function click() {
      const area = btn.closest('.popup__area');
      const wrap = area.querySelector('.popup__contacts-wrap');
      area.prepend(wrap);

      area.style.paddingTop = '25px';
      area.style.paddingBottom = '25px';
      const contactsWrap = document.createElement('div');
      contactsWrap.classList.add('popup__contacts');
      contactsWrap.classList.add('popup-contacts');
      contactsWrap.classList.add('input-parent');
      contactsWrap.innerHTML = contacts;
      wrap.append(contactsWrap);

      const input = contactsWrap.querySelector('input');

      if (contactsWrap.querySelector('.dropdown__text').textContent === 'Телефон') {
        mask(input);
      } else {
        removeMask(input);
      }

      contactsWrap.querySelector('.popup-contacts__delete').addEventListener('click', () => {
        contactsWrap.remove();

        btn.classList.remove('popup-add--delete');

        if (wrap.innerHTML === '') {
          area.style.paddingTop = '8px';
          area.style.paddingBottom = '8px'
        }
      });

      const dropdowns = contactsWrap.querySelectorAll('.dropdown');

      dropdowns.forEach(dropdown => {
        const top = dropdown.querySelector('.dropdown__top');
        getDropdown(dropdown, top, contactsWrap);
      });

      if (document.querySelectorAll('.dropdown').length >= 10) {
        btn.classList.add('popup-add--delete');
      } 
    });
  });
}