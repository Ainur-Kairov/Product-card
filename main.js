// Покраска первой карточки

const firstProductCard = document.querySelector(`.product-card`);
const changeColorFirstCardButton = document.querySelector(`#change-color-first-card`);

changeColorFirstCardButton.addEventListener(`click`, () => {
  firstProductCard.style.backgroundColor = blueColorHash;
})


// Покраска всех карточек

const productCards = document.querySelectorAll(`.product-card`);
const changeColorAllCardButton = document.querySelector(`#change-color-all-card`);
const greenColorHash = `#00FF00`;
const blueColorHash = `#0000FF`

changeColorAllCardButton.addEventListener(`click`, () => {
  productCards.forEach((card) => card.style.backgroundColor = greenColorHash);
})


// Открыть google

const openGoogleButton = document.querySelector(`#open-google`);

openGoogleButton.addEventListener(`click`, openGoogle)

function openGoogle() {
  const answer = confirm(`Вы действительно хотите открыть Google?`);

  if (answer === true) {
    window.open(`https://google.com`)
  } else {
    return;
  }
}


// Вывод консоль лог

const outputLogButton = document.querySelector(`#output-console-log`);

outputLogButton.addEventListener(`click`, () => outputConsoleLog(`ДЗ №6`))

function outputConsoleLog(message) {
  alert(message)
  console.log(message)
}


// Вывод консоль лог "Выбери свой продукт"

const title = document.querySelector('.catalog__title');

title.addEventListener('mouseenter', function() {
    console.log(title.textContent);
});


// Кнопка с меняющимися цветами

const button = document.querySelector('#change-color-button');

button.addEventListener('click', function() {
    button.classList.toggle('active');
});
