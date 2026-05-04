import { getPopup } from "./popup.js";
import { validation, initValidation } from "./validate.js";
import { hidePlaceholder } from "./hidePlaceholder.js";
import { filtration } from "./filtrate.js";
import { mask, removeMask } from "./mask.js";
import { determineHeight } from "./height.js";
import { filter } from "./filter.js";
import { close } from "./close.js";
import { formatDate, formatTime } from "./format.js";
import { createNewContacts } from "./createContacts.js";
import { getContacts } from "./getContacts.js";
import { addContacts } from "./addContacts.js";
import { openContacts } from "./openContacts.js";
import { startLoader } from "./loader.js";
import { sortById } from "./sort.js";
import { serverAddClients, serverGetClients, serverGetClientsId, serverUpdateClients, 
  serverDeleteClients } from "./serverFunctions.js";
import { contacts, preload, contactIcons, $headings, input } from "./vars.js";

function getFIO(clientObj) {
  let fio = `${clientObj.surname} ${clientObj.name} ${clientObj.lastName}`;
  return fio;
}

let serverData = await serverGetClients();
let clients = [];

if (serverData !== null) {
  clients = serverData;
}

let clientsCopy = clients;
clients = getSortedAndFilteredClients('id', true);

hidePlaceholder();

for (const clientObj of clients) {
  clientObj.fio = getFIO(clientObj);
}

document.addEventListener('click', e => {
  if (!e.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown').forEach(el => {
      el.classList.remove('dropdown--active');
    });
  }
});

// инициализируем удаление попапа
function initDeletePopup() {
  const popup = document.querySelector('.popup--delete');
  if (!popup) return;

  popup.querySelector('.popup-cancel').addEventListener('click', (e) => {
    e.preventDefault();
    popup.classList.remove('open');
    setTimeout(close, 500);
  });

  popup.querySelector('.popup-delete').addEventListener('click', async (e) => {
    e.preventDefault();

    const openPopup = document.querySelector('.popup--delete.open');
    if (!openPopup) return;

    const id = openPopup.dataset.number;
    const tr = document.querySelector(`tr[data-id="${id}"]`);

    await serverDeleteClients(id);

    popup.classList.remove('open');
    tr?.remove();
    setTimeout(() => {
      document.body.style.paddingRight = '0px';
      document.body.classList.remove('lock');
    }, 500);

    const $clientsTable = document.getElementById('clients-table');
    $clientsTable.style.height = $clientsTable.offsetHeight - 60 + 'px';

    await reloadAfterDelete();
  });
}

// инициализируем изменение попапа
function initEditPopup() {
  const popup = document.querySelector('.popup--change');
  if (!popup) return;

  popup.querySelector('.popup-delete-client').addEventListener('click', async (e) => {
    e.preventDefault();

    const openPopup = document.querySelector('.popup--change.open');
    if (!openPopup) return;

    const id = openPopup.dataset.number;
    const tr = document.querySelector(`tr[data-id="${id}"]`);

    await serverDeleteClients(id);

    popup.classList.remove('open');
    tr?.remove();

    setTimeout(() => {
      document.body.style.paddingRight = '0px';
      document.body.classList.remove('lock');

      popup.querySelectorAll('.popup-contacts').forEach(el => el.remove());

      if (popup.querySelector('.popup__contacts-wrap').textContent === '') {
        popup.querySelector('.popup__area').style.paddingTop = '8px';
        popup.querySelector('.popup__area').style.paddingBottom = '8px';
      }
    }, 500);

    const $clientsTable = document.getElementById('clients-table');
    $clientsTable.style.height = $clientsTable.offsetHeight - 60 + 'px';

    await reloadAfterDelete();
  });
}

async function reloadAfterDelete() {
  input.value = '';
  clients = await serverGetClients();
  for (const clientObj of clients) clientObj.fio = getFIO(clientObj);
  clientsCopy = filter(clients, 'fio', '');
  render(clientsCopy, preload, false, true);
}

// Вызываю функцию удаления попапа 1 раз
initDeletePopup();
initEditPopup();

function fillClientsData(clientsObj, tr, btn) {
  const popup = document.querySelector('.popup--change');

  btn.addEventListener('click', async e => {
    e.preventDefault();

    if (popup) {
      let lastname = document.getElementById('lastname-change');
      let name = document.getElementById('name-change');
      let surname = document.getElementById('surname-change');
      lastname.value = clientsObj.lastName;
      name.value = clientsObj.name;
      surname.value = clientsObj.surname;

      mask();

      popup.querySelector('.popup__id').textContent = `ID: ${clientsObj.id}`;

      getContacts(clientsObj.contacts, popup);
    }
  });
}

async function render(clients, text, bool, sort = false) {
  const $table = document.querySelector('.table');
  const $clientsTable = document.getElementById('clients-table');

  $clientsTable.innerHTML = text;

  if (clients.length === 0) {
    $table.classList.add('table--hidden');
  } else {
    $table.classList.remove('table--hidden');
  }

  function getLoader() {
    if ($table.offsetHeight > window.innerHeight && document.querySelector('.preloader__loader')) {
      const $loader = document.querySelector('.preloader__loader');
      let x = window.innerHeight / 3;
      $loader.style.top = x + 'px';
    }
  }

  if (input.value === '') {
    getLoader();
  }

  for (const clientsObj of clients) {
    let $newTr = await getClients(clientsObj);
    $clientsTable.append($newTr);
  }

  determineHeight(clients);

  if (sort) {
    sortById();
  }
  
  getPopup();
  openContacts();
  startLoader(bool);
  getLoader();
}

export async function getClients(clientsObj) {
  const $tr = document.createElement('tr');
  const $tdFIO = document.createElement('td');
  const $tdCreate = document.createElement('td');
  const $tdChange = document.createElement('td');
  const $tdID = document.createElement('td');
  const $tdContacts = document.createElement('td');
  const $tdActions = document.createElement('td');
  const $tdContactsWrap = document.createElement('div');
  const $tdCreateWrap = document.createElement('div');
  const $tdChangeWrap = document.createElement('div');
  const $tdCreateDate = document.createElement('div');
  const $tdCreateTime = document.createElement('div');
  const $tdChangeDate = document.createElement('div');
  const $tdChangeTime = document.createElement('div');
  const $tdChange2Link = document.createElement('a');
  const $tdDeleteLink = document.createElement('a');
  const $tdActionsWrap = document.createElement('div');
  const $tdChange2 = document.createElement('div');
  const $tdDelete = document.createElement('div');

  $tdFIO.classList.add('table__td');
  $tdFIO.classList.add('table__td--fio');
  $tdID.classList.add('table__td');
  $tdID.classList.add('table__td--id');
  $tdCreate.classList.add('table__td');
  $tdCreate.classList.add('table__td--create');
  $tdChange.classList.add('table__td');
  $tdChange.classList.add('table__td--change');
  $tdContacts.classList.add('table__td');
  $tdContacts.classList.add('table__td--contacts');
  $tdContactsWrap.classList.add('table__td-wrap');
  $tdCreateDate.classList.add('table__create-date');
  $tdCreateTime.classList.add('table__create-time');
  $tdChangeDate.classList.add('table__change-date');
  $tdChangeTime.classList.add('table__change-time');
  $tdChange2.classList.add('table__td');
  $tdChange2.classList.add('table__td--change2');
  $tdDelete.classList.add('table__td');
  $tdDelete.classList.add('table__td--delete');
  $tdChange2Link.classList.add('table__change-link');
  $tdChange2Link.classList.add('popup-btn');
  $tdDeleteLink.classList.add('table__delete-link');
  $tdDeleteLink.classList.add('popup-btn');
  $tdActions.classList.add('table__actions');
  $tdActionsWrap.classList.add('table__actions-wrap');

  $tdContacts.append($tdContactsWrap);
  $tdCreate.append($tdCreateWrap);
  $tdChange.append($tdChangeWrap);
  $tdCreateWrap.append($tdCreateDate, $tdCreateTime);
  $tdChangeWrap.append($tdChangeDate, $tdChangeTime);
  $tdChange2.append($tdChange2Link);
  $tdDelete.append($tdDeleteLink);
  $tdActionsWrap.append($tdChange2, $tdDelete);
  $tdActions.append($tdActionsWrap);

  $tdFIO.textContent = `${clientsObj.surname} ${clientsObj.name} ${clientsObj.lastName}`;
  $tdCreateDate.textContent = `${formatDate(new Date(clientsObj.createdAt))}`;
  $tdCreateTime.textContent = `${formatTime(new Date(clientsObj.createdAt))}`;
  $tdChangeDate.textContent = `${formatDate(new Date(clientsObj.updatedAt))}`;
  $tdChangeTime.textContent = `${formatTime(new Date(clientsObj.updatedAt))}`;
  $tdID.textContent = clientsObj.id;
  $tdChange2Link.textContent = 'Изменить';
  $tdDeleteLink.textContent = 'Удалить';

  $tdChange2Link.setAttribute('href', '#popup-change');
  $tdDeleteLink.setAttribute('href', '#popup-delete');

  $tr.dataset.id = clientsObj.id;
  
  $tdDeleteLink.addEventListener('click', () => {
    document.querySelector('.popup--delete').dataset.number = clientsObj.id;
    document.querySelector('.popup--change').dataset.number = clientsObj.id;
  });

  $tdChange2Link.addEventListener('click', () => {
    document.querySelector('.popup--delete').dataset.number = clientsObj.id;
    document.querySelector('.popup--change').dataset.number = clientsObj.id;
  });

  const contacts = clientsObj.contacts;

  for (const contact of contacts) {
    let add = contactIcons[4];

    const $tooltip = document.createElement('span');
    const $tooltipBtn = document.createElement('button');
    const $tooltipText = document.createElement('span');
    const $tooltipLink = document.createElement('a');

    $tooltip.classList.add('tooltip');
    $tooltipBtn.classList.add('tooltip-btn');
    $tooltipBtn.classList.add('btn-reset');
    $tooltipText.classList.add('tooltip-text');
    $tooltipLink.classList.add('tooltip-link');

    $tooltipLink.innerHTML = `${contact.value}`;

    if (contact.type === 'Телефон' || contact.type === 'Доп. телефон') {
      $tooltipLink.setAttribute('href', `tel: ${$tooltipLink.innerHTML}`);
      $tooltipLink.classList.add('tooltip-link--phone');
    } else if (contact.type === 'Email') {
      $tooltipLink.setAttribute('href', `mailto: ${$tooltipLink.innerHTML}`);
      $tooltipLink.classList.add('tooltip-link--mail');
    } else {
      $tooltipLink.setAttribute('href', `${$tooltipLink.innerHTML}`);
      $tooltipLink.setAttribute('target', '_blank');
    }

    const $tooltipCaption = document.createElement('span');
    $tooltipCaption.classList.add('tooltip-caption');
    $tooltipCaption.innerHTML = `${contact.type}:`;
    $tooltipText.append($tooltipCaption, $tooltipLink);

    for (let j = 0; j < 4; j++) {
      let obj = contactIcons[j];

      if (contact.type === 'Vk' || contact.type === 'Email' || contact.type === 'Facebook' || contact.type === 'Телефон') {
        if (contact.type === obj.type) {
          $tooltipBtn.innerHTML = `${obj.value}`;
        }
      } else {
        $tooltipBtn.innerHTML = `${add.value}`;
      }
    }

    $tooltip.append($tooltipBtn, $tooltipText);
    $tdContactsWrap.append($tooltip);
  }

  await fillClientsData(clientsObj, $tr, $tdChange2Link);

  $tr.append($tdID, $tdFIO, $tdCreate, $tdChange, $tdContacts, $tdActions);

  return $tr
}

await render(clients, preload, false);

createNewContacts();

async function saveClients() {
  const popup = document.querySelector('.popup--add');

  if (popup) {
    const form = popup.querySelector('.popup__form');
    const $cancel = popup.querySelector('.popup-cancel');

    initValidation(form);

    $cancel.addEventListener('click', e => {
      e.preventDefault();

      popup.classList.remove('open');
      setTimeout(close, 500);
    });

    form.addEventListener('submit', async event => {
      event.preventDefault();

      const newClientsObj = {
        name: (document.getElementById('name').value).trim(),
        surname: (document.getElementById('surname').value).trim(),
        lastName: (document.getElementById('lastname').value).trim(),
        contacts: []
      }

      addContacts(newClientsObj);

      await serverAddClients(newClientsObj);

      if (validation(form) === true) {
        let serverData = await serverGetClients();
        clients = serverData;

        input.value = '';
        const fio = input.value.trim();
        clientsCopy = filter(clients, 'fio', fio);

        for (const clientObj of clients) {
          clientObj.fio = getFIO(clientObj);
        }

        await render(clientsCopy, preload, false, true);

        document.querySelector('.popup.open').classList.remove('open');

        popup.querySelectorAll('.popup-contacts').forEach(el => {
          el.remove();
        });

        setTimeout(close, 500);
      }
    });
  }
}

saveClients();

async function updateClients() {
  const popup = document.querySelector('.popup--change');

  if (popup) {
    const form = popup.querySelector('.popup__form');

    initValidation(form);

    form.addEventListener('submit', async event => {
      event.preventDefault();

      const newClientsObj = {
        name: (document.getElementById('name-change').value).trim(),
        surname: (document.getElementById('surname-change').value).trim(),
        lastName: (document.getElementById('lastname-change').value).trim(),
        contacts: []
      }

      addContacts(newClientsObj);

      newClientsObj.id = popup.dataset.number;

      await serverUpdateClients(newClientsObj, newClientsObj.id);

      if (validation(form) === true) {
        let serverData = await serverGetClients();

        clients = serverData;
        clientsCopy = clients;
        input.value = '';

        for (const clientObj of clients) {
          clientObj.fio = getFIO(clientObj);
        }

        await render(clients, preload, false, true);

        document.querySelector('.popup.open').classList.remove('open');

        popup.querySelectorAll('.popup-contacts').forEach(el => {
          el.remove();
        });

        setTimeout(close, 500);
      }
    });
  }
}

await updateClients();

input.addEventListener("keypress", event => {
  const value = event.keyCode;
  if (!((value >= 1040 && value <= 1103) || event.key == ' ' || event.key == '-')) {
    event.preventDefault();
  }
});

input.addEventListener('input', async event => {
  event.preventDefault();

  let serverData = await serverGetClients();

  clients = serverData;

  for (const clientObj of clients) {
    clientObj.fio = getFIO(clientObj);
  }

  const fio = input.value.trim();
  clientsCopy = clients;
  clientsCopy = filter(clientsCopy, 'fio', fio);

  setTimeout(render, 300, clientsCopy, preload, false, true);
});

filtration();

function getSortedAndFilteredClients(prop, dir) {
  for (const clientObj of clients) {
    clientObj.fio = getFIO(clientObj);
  }

  const fio = input.value.trim();
  clientsCopy = clients;

  clientsCopy = filter(clientsCopy, 'fio', fio);

  return clientsCopy.sort((a, b) => {
    if (a[prop] < b[prop]) return dir ? 1 : -1;
    if (a[prop] > b[prop]) return dir ? -1 : 1;
    return 0;
  });
}

for (let i = 0; i < 4; i++) {
  $headings[i].addEventListener('click', async e => {
    e.preventDefault();

    let arrow = $headings[i].querySelector('.table__arrow');
    let letters = $headings[i].querySelector('.table__letters');
    arrow.classList.toggle('table__arrow--transform');

    if (letters) {
      letters.classList.toggle('table__letters--transform');
    }

    if (i === 0) {
      clientsCopy = getSortedAndFilteredClients('id', false);

      if (arrow.classList.contains('table__arrow--transform')) {
        clientsCopy = getSortedAndFilteredClients('id', true);
      }
    }

    if (i === 1) {
      clientsCopy = getSortedAndFilteredClients('fio', false);

      if (arrow.classList.contains('table__arrow--transform')) {
        clientsCopy = getSortedAndFilteredClients('fio', true);
      }
    }

    if (i === 2) {
      clientsCopy = getSortedAndFilteredClients('createdAt', false);

      if (arrow.classList.contains('table__arrow--transform')) {
        clientsCopy = getSortedAndFilteredClients('createdAt', true);
      }
    }

    if (i === 3) {
      clientsCopy = getSortedAndFilteredClients('updatedAt', false);

      if (arrow.classList.contains('table__arrow--transform')) {
        clientsCopy = getSortedAndFilteredClients('updatedAt', true);
      }
    }

    await render(clientsCopy, preload, false, false);
  });
}




