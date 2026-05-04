export function addContacts(newClientsObj) {
  let arrObj = [];

  document.querySelectorAll('.popup-contacts').forEach(el => {
    arrObj.push({
      type: el.querySelector('.dropdown__text').textContent,
      value: el.querySelector('.popup-contacts__input').value,
    });
  });

  newClientsObj.contacts = arrObj;
}