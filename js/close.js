export function close() {
  document.getElementById("name").value = '';
  document.getElementById("lastname").value = '';
  document.getElementById("surname").value = '';

  document.querySelectorAll('.popup-contacts__input').forEach(el => {
    el.value = ''
  });

  document.querySelectorAll('.popup-contacts').forEach(el => {
    el.style.display = 'none';
  });

  document.querySelectorAll('.popup__area').forEach(area => {
    area.style.paddingTop = '8px';
    area.style.paddingBottom = '8px';
  });

  document.body.style.paddingRight = '0px';
  document.body.classList.remove('lock');
}