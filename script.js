// Переменные
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const bankSection = document.querySelector('.bank-section');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginUsernameInput = document.getElementById('login-username');
const loginPasswordInput = document.getElementById('login-password');
const clickerBtn = document.getElementById('clicker-btn');
const balanceDisplay = document.getElementById('balance');
const logoutBtn = document.getElementById('logout-btn');
const cardSection = document.getElementById('card-section');
const cardNumberDisplay = document.getElementById('card-number');
const cardCodeDisplay = document.getElementById('card-code');
const historyList = document.getElementById('history-list');
const captchaQuestion = document.getElementById('captcha-question');
const captchaAnswer = document.getElementById('captcha-answer');
const usernameDisplay = document.getElementById('username-display');
const balanceDisplayTop = document.getElementById('balance-display');

// Генерация капчи
function generateCaptcha() {
  const num1 = Math.floor(Math.random() * 10);
  const num2 = Math.floor(Math.random() * 10);
  captchaQuestion.textContent = `${num1} + ${num2}`;
  return num1 + num2;
}

// Обработчик регистрации
document.getElementById('register-btn').addEventListener('click', () => {
  const username = usernameInput.value;
  const password = passwordInput.value;
  const captchaSolution = parseInt(captchaAnswer.value);
  const correctAnswer = generateCaptcha();

  if (username && password && captchaSolution === correctAnswer) {
    localStorage.setItem('username', username);
    localStorage.setItem('password', password);
    localStorage.setItem('balance', 0);
    localStorage.setItem('history', JSON.stringify([]));
    localStorage.setItem('card', generateCard());
    showBankSection();
  } else {
    alert('Пожалуйста, решите капчу правильно и введите логин и пароль');
  }
});

// Вход
document.getElementById('login-btn').addEventListener('click', () => {
  const username = loginUsernameInput.value;
  const password = loginPasswordInput.value;
  if (username === localStorage.getItem('username') && password === localStorage.getItem('password')) {
    showBankSection();
  } else {
    alert('Неверный логин или пароль');
  }
});

// Показать раздел банка
function showBankSection() {
  registerForm.style.display = 'none';
  loginForm.style.display = 'none';
  bankSection.style.display = 'block';
  updateBalance();
  loadCard();
  loadTransactionHistory();
  const username = localStorage.getItem('username');
  usernameDisplay.textContent = username;
  balanceDisplayTop.textContent = localStorage.getItem('balance');
}

// Обновление баланса
clickerBtn.addEventListener('click', () => {
  let balance = parseInt(localStorage.getItem('balance'));
  balance += 1;
  localStorage.setItem('balance', balance);
  updateBalance();
  addTransaction(`+1 руб. Баланс: ${balance}`);
});

// Выход
logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('username');
  localStorage.removeItem('password');
  localStorage.removeItem('balance');
  localStorage.removeItem('history');
  localStorage.removeItem('card');
  location.reload();
});

// Обновить баланс на экране
function updateBalance() {
  balanceDisplay.textContent = localStorage.getItem('balance');
}

// Генерация карты
function generateCard() {
  const cardNumber = '**** **** **** ' + Math.floor(1000 + Math.random() * 9000);
  const cardCode = Math.floor(100000 + Math.random() * 900000);
  return JSON.stringify({ cardNumber, cardCode });
}

// Загрузка карты
function loadCard() {
  const card = JSON.parse(localStorage.getItem('card'));
  cardNumberDisplay.textContent = card.cardNumber;
  cardCodeDisplay.textContent = card.cardCode;
  cardSection.style.display = 'block';
}

// Загрузка истории транзакций
function loadTransactionHistory() {
  const history = JSON.parse(localStorage.getItem('history'));
  history.forEach(transaction => {
    const li = document.createElement('li');
    li.textContent = transaction;
    historyList.appendChild(li);
  });
}

// Добавление транзакции в историю
function addTransaction(transaction) {
  const history = JSON.parse(localStorage.getItem('history'));
  history.push(transaction);
  localStorage.setItem('history', JSON.stringify(history));
  const li = document.createElement('li');
  li.textContent = transaction;
  historyList.appendChild(li);
}

// Изменение фона
function setBackground(number) {
  const backgrounds = [
    'url(images/background1.jpg)',
    'url(images/background2.jpg)',
    'url(images/background3.jpg)',
    'url(images/background4.jpg)',
    'url(images/background5.jpg)'
  ];
  document.body.style.backgroundImage = backgrounds[number - 1];
  document.body.style.backgroundSize = 'cover';
  document.body.style.backgroundPosition = 'center';
}

