(function(){
  const form = document.getElementById('contactForm');
  const nameEl = document.getElementById('name');
  const phoneEl = document.getElementById('phone');
  const messageEl = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const phoneError = document.getElementById('phoneError');
  const messageError = document.getElementById('messageError');
  const formNote = document.getElementById('formNote');

  function showError(el, text){
    el.textContent = text;
  }

  function clearErrors(){
    nameError.textContent = '';
    phoneError.textContent = '';
    messageError.textContent = '';
    formNote.textContent = '';
  }

  function validateName(){
    const value = nameEl.value.trim();
    if(value.length < 2){
      showError(nameError, 'Пожалуйста, введите имя более чем из 1 буквы.');
      return false;
    }
    return true;
  }

  function validatePhone(){
    const value = phoneEl.value.trim();
    const re = /^\+?\d[\d\s\-()]{6,}$/;
    if(!re.test(value)){
      showError(phoneError, 'Введите корректный телефон (например +7 123 456-78-90).');
      return false;
    }
    return true;
  }

  function validateMessage(){
    const value = messageEl.value.trim();
    if(value.length < 10){
      showError(messageError, 'Сообщение должно содержать не менее 10 символов.');
      return false;
    }
    return true;
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    clearErrors();
    const ok = validateName() && validatePhone() && validateMessage();
    if(ok){
      // Здесь можно отправлять на ваш сервер via fetch.
      // Для примера показываем имитацию отправки.
      formNote.textContent = 'Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.';
      form.reset();
    } else {
      formNote.textContent = 'Пожалуйста, исправьте ошибки в форме.';
    }
  });

})();