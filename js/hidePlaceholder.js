export function hidePlaceholder() {
  const placeholders = document.querySelectorAll('.placeholder');

  placeholders.forEach(el => {
    el.classList.remove('placeholder--hidden');
    const parent = el.closest('.input-parent');
    const input = parent.querySelector('.popup__input');

    input.addEventListener('input', () => {
      if (input.value !== '') {
        el.classList.add('placeholder--hidden');
      } else {
        el.classList.remove('placeholder--hidden');
      }
    });

    input.addEventListener('blur', () => {
      if (input.value.trim() === '') {
        el.classList.remove('placeholder--hidden');
      }
    });
  });
}