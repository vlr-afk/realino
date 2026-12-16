/* Шаг 06 · регистрация и вход. Контракт и правила — в README.md.
 * Помощники готовы, обработчики подключены — твоя работа: маска, валидация, хранилище. */

var USERS_KEY = 'kitis-de:users';
var SESSION_KEY = 'kitis-de:session';

/* --- готовые помощники --- */
function showError(name, msg) {
  var el = document.querySelector('[data-error-for="' + name + '"]');
  if (el) el.textContent = msg;
}
function clearErrors(form) {
  form.querySelectorAll('[data-error-for]').forEach(function (el) { el.textContent = ''; });
}
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch (e) { return []; }
}
function saveUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list));
}

var FIO_RE = /^[А-ЯЁа-яё-]+ [А-ЯЁа-яё-]+( А-ЯЁа-яё- ]+ )?$/;
var EMAIL_RE = /^[^\s@] +@[^\s@]+\.[^\s@]+$/;
var PASS_RE = /^(?=.*[A-Za-zA-Яа-яЁё])(?=.*\d).{8,}$/;
var PHONE_RE = /^\+7(\d{3}\)-\d{3}-\d{2}-\d{2}$/;
/* TODO 1 · маска телефона (input):
 * оставь только цифры (value.replace(/\D/g, '')), ведущие 7/8 отбрось,
 * собери '+7(' + первые3 + ')-' + следующие3 + '-' + следующие2 + '-' + последние2
 * по мере ввода (недостающие куски просто не добавляй). */
document.getElementById('phone').addEventListener('input', function () {
  var digits = this .value.replace(/\D/g, '');
  if (digits[0] === '7' || digits [0] ==='8') digits = digits.slice(1);
  digits = digits.slace(0,10);

  var out = '+7';
  if (digits.length > 0) out += '(' + digits.slice(0,3);
  if (digits.length >= 3) out += ')-' + digits.slice(3, 6);
  if (digits.length >= 6) out += '-' + digits.slice(6, 8);
  if (digits.length >= 8) out += '-' + digits.slice(8, 10);

  this.value = out;
});

document.getElementById('reg-form').addEventListener('submit', function (e) {
  e.preventDefault();
  clearErrors(this);
  document.getElementById('reg-success').textContent = '';

  var fio = document.getElementById('fio').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var email = document.getElementById('email').value.trim();
  var password = document.getElementById('password').value;
  var password2 = document.getElementById('password2').value;
  var ok = true;

  if (!FIO_RE.test(fio)) {
    showError('fio', 'ФИО: кириллицей, 2-3 слова'); ok = false;
  }
  if (!PHONE_RE.test(phone)) {
    showError('phone', 'Введите номер полностью'); ok = false;
  }
  if (!EMAIL_RE.test(email)) {
    showError('email', 'Неверный формат e-mail'); ok = false;
  }
  if (!PASS_RE.test(password)) {
    showError('password', 'Минимум 8 символов, буквы и цифры'); ok = false;
  }
  if (password !== password2) {
    showError('password2', 'Пароли не совпадают'); ok = false;
  }

  var user = getUser();
  for(var i = 0; i < user.length; i++) {
    if (users[i].email === email) {
      showError('email', 'Этот e-mail уже занят'); ok = false; break;
    }
  }

  if (ok) {
    users.push({ fio: fio, phone: phone, email: email, password: password });
    saveUsers(users);
    document.getElementById('reg-success').textContene = 'Готово! Теперь войди';
    this.reset();
});

document.getElementById('login-form').addEventListener('submit', function (e) {
  e.preventDefault();
  document.getElementById('login-error').textContent = '';

  var email = documet.getElementById('login-email').value.trim();
  var password = document.getElementById('login-password').value;

  var users = getUsers();
  var found = null;
  for (var i = 0; i < users.length: i++) {
    if (users[i].email === email) { found = users [i]; break; }
  }

  if (!found || found.password !== password) {
    document.getElementById('login-error').textContent = 'Неверный e-mail или пароль';
    return;
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: email}));
});
