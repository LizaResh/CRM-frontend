import { mask, removeMask } from "./mask.js";
import { getDropdown } from "./dropdown.js";
import { contacts } from "./vars.js";

export function getContacts(contactsNew, popup) {
  contactsNew.forEach(contact => {
    const area = popup.querySelector('.popup__area');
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

    const dropdown = contactsWrap.querySelector('.dropdown');
    const input = contactsWrap.querySelector('input');

    contactsWrap.querySelector('.popup-contacts__delete').addEventListener('click', () => {
      const btn = popup.querySelector('.popup-add');

      if (btn.classList.contains('popup-add--delete')) {
        btn.classList.remove('popup-add--delete'); 
      }

      contactsWrap.remove();

      if (wrap.innerHTML === '') {
        area.style.paddingTop = '8px';
        area.style.paddingBottom = '8px'
      }
    });

    const top = dropdown.querySelector('.dropdown__top');
    const topText = top.querySelector('.dropdown__text');

    getDropdown(dropdown, top, contactsWrap);

    top.querySelector('.dropdown__text').textContent = contact.type;
    contactsWrap.querySelector('.popup-contacts__input').value = contact.value;

    if (contact.type === 'Телефон') {
      Inputmask("+7 (999) 999-99-99").mask(contactsWrap.querySelector('.popup-contacts__input'));
    }

    if (topText.textContent === 'Vk' || topText.textContent === 'Facebook' || topText.textContent ===
      'Другое') {
      dropdown.parentNode.querySelector('.popup-contacts__input').setAttribute('type', 'text');
      removeMask(input);
    } else if (topText.textContent === 'Телефон') {
      dropdown.parentNode.querySelector('.popup-contacts__input').setAttribute('type', 'tel');
      mask(input);
    } else if (topText.textContent === 'Email') {
      dropdown.parentNode.querySelector('.popup-contacts__input').setAttribute('type', 'mail');
      removeMask(input);
    }
  });
}