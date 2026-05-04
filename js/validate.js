function deleteError(input) {
  const parent = input.closest('.input-parent');

  if (parent.classList.contains('error')) {
    parent.querySelector('.error-label').remove();
    parent.classList.remove('error');
  }
}

function createError(input, text) {
  const parent = input.closest('.input-parent');
  const errorLabel = document.createElement('label');

  errorLabel.textContent = text;
  errorLabel.classList.add('error-label');
  parent.classList.add('error');

  parent.append(errorLabel);
}

export function initValidation(form) {
  form.addEventListener('input', (e) => {
    const input = e.target;
    if (!input.matches('input')) return;

    deleteError(input);

    if (input.getAttribute('type') === 'tel') {
      let arr = String(input.value);
      let value = '';

      for (let index in arr) {
        if (isNaN(arr[index]) != true && arr[index] != ' ') {
          value += Number(arr[index]);
        }
      }

      if (value.length === 0) {
        deleteError(input);
        createError(input, 'Поле не заполнено');
      } else if (value.length < 11) {
        deleteError(input);
        createError(input, 'Введите номер целиком!');
      } else {
        deleteError(input);
      }
    } else if (input.dataset.required === 'true') {
      if ((input.value).trim() === '') {
        deleteError(input);
        createError(input, 'Поле не заполнено');
      } else {
        deleteError(input);
      }
    }
  });
}

export function validation(form) {
  let result = true;
  const inputs = form.querySelectorAll('input');

  inputs.forEach(input => {
    deleteError(input);
    
    if (input.getAttribute('type') === 'tel') {
      let arr = String(input.value);
      let value = '';

      for (let index in arr) {
        if (isNaN(arr[index]) != true && arr[index] != ' ') {
          value += Number(arr[index]);
        }
      }

      if (value.length < 11) {
        deleteError(input);
        createError(input, 'Введите номер целиком!');
        result = false;
      }
    }

    if (input.dataset.required === 'true') {
      if ((input.value).trim() === '') {
        deleteError(input);
        createError(input, 'Поле не заполнено');
        result = false;
      }
    }
  });

  return result;
}
