import { hidePlaceholder } from "./hidePlaceholder.js";

export function getPopup() {
  const btns = document.querySelectorAll('.popup-btn');
  const body = document.body;
  const lockPadding = document.querySelectorAll('.lock-padding');
  let unlock = true;
  const timeout = 500;

  btns.forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();

      const popupName = el.getAttribute('href').replace('#', '');
      const currentPopup = document.getElementById(popupName);
      popupOpen(currentPopup);
      hidePlaceholder();
    });
  });

  const popupCloseIcon = document.querySelectorAll('.popup__close');

  popupCloseIcon.forEach(el => {
    el.addEventListener('click', (e) => {
      popupClose(el.closest('.popup'));
      e.preventDefault();
    });
  });

  function popupOpen(currentPopup) {
    if (currentPopup && unlock) {
      const popupActive = document.querySelector('.popup.open');

      if (popupActive) {
        popupClose(popupActive, false);
      } else {
        bodyLock();
        body.classList.add('lock');
      }

      currentPopup.classList.add('open');

      currentPopup.addEventListener('click', e => {
        if (!(e.target.closest('.popup__content') || e.target.closest('.popup-contacts__form'))) {
          popupClose(e.target.closest('.popup'));
        }
      });
    }
  }

  function popupClose(popupActive, doUnlock = true) {
    if (unlock) {
      popupActive.classList.remove('open');

      if (doUnlock) {
        bodyUnLock();
      }
    }
  }

  function bodyLock() {
    const lockPaddingValue = window.innerWidth - document.body.offsetWidth + 'px';

    lockPadding.forEach(el => {
      el.style.paddingRight = lockPaddingValue;
    });

    body.style.paddingRight = lockPaddingValue;
    body.classList.add('lock');

    unlock = false;

    setTimeout(function () {
      unlock = true;
    }, timeout);
  }

  function bodyUnLock() {
    setTimeout(function () {
      lockPadding.forEach(el => {
        el.style.paddingRight = '0px';
      });

      body.style.paddingRight = '0px';
      body.classList.remove('lock');

      document.querySelectorAll('.popup__input').forEach(el => {
        el.value = '';
      });

      document.querySelectorAll('.popup-contacts').forEach(el => {
        el.remove();
      });

      document.querySelectorAll('.popup__area').forEach(area => {
        area.style.paddingTop = '8px';
        area.style.paddingBottom = '8px';
      });

      document.querySelectorAll('.popup-add').forEach(el => {
        el.classList.remove('popup-add--delete');
      });

      document.querySelectorAll('.popup__form input').forEach(input => {
        const parent = input.parentNode;

        if (parent.classList.contains('error')) {
          parent.querySelector('.error-label').remove();
          parent.classList.remove('error');
        }
      });

    }, timeout);

    unlock = false;

    setTimeout(function () {
      unlock = true;
    }, timeout);
  }

  document.addEventListener('keydown', function (e) {
    if (e.which === 27) {
      const popupActive = document.querySelector('.popup.open');
      popupClose(popupActive);
    }
  });
}