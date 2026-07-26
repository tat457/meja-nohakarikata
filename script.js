const ruler = document.querySelector('#ruler');
const answerForm = document.querySelector('#answer-form');
const answerInput = document.querySelector('#answer');
const message = document.querySelector('#message');
const nextButton = document.querySelector('#next-button');
const scoreElement = document.querySelector('#score');
const questionNumberElement = document.querySelector('#question-number');
const levelButtons = document.querySelectorAll('.level-button');
const rulerTypeButtons = document.querySelectorAll('.ruler-type-button');
const smallestTickElement = document.querySelector('#smallest-tick');

let level = 'easy';
let rulerStep = 1;
let answer = 0;
let score = 0;
let questionNumber = 1;
let answered = false;

function formatCentimeters(value) {
  return Number(value.toFixed(1)).toString();
}

function getQuestionStep() {
  if (level === 'easy') return 10;
  if (level === 'normal') return rulerStep === 1 ? 5 : 4;
  return rulerStep;
}

function createQuestion() {
  const step = getQuestionStep();
  const possibleValues = [];
  for (let value = 10; value < 100; value += step) possibleValues.push(value);
  answer = possibleValues[Math.floor(Math.random() * possibleValues.length)];
  answered = false;
  answerInput.value = '';
  answerInput.disabled = false;
  answerInput.focus();
  message.className = 'message';
  message.textContent = '目盛りをよく見て、数字を入れよう！';
  nextButton.hidden = true;
  drawRuler();
}

function drawRuler() {
  ruler.replaceChildren();
  for (let millimeter = 0; millimeter <= 100; millimeter += 1) {
    if (millimeter % rulerStep !== 0) continue;
    const tick = document.createElement('span');
    const position = millimeter;
    tick.className = `tick ${millimeter % 10 === 0 ? 'major' : millimeter % 5 === 0 && rulerStep === 1 ? 'half' : 'minor'}`;
    tick.style.left = `${position}%`;
    ruler.append(tick);

    if (millimeter % 10 === 0) {
      const label = document.createElement('span');
      label.className = 'tick-label';
      label.style.left = `${position}%`;
      label.textContent = millimeter / 10;
      ruler.append(label);
    }
  }

  const target = document.createElement('span');
  target.className = 'target-line';
  target.style.left = `${answer}%`;
  ruler.append(target);

  const badge = document.createElement('span');
  badge.className = 'target-badge';
  badge.style.left = `${answer}%`;
  badge.textContent = 'ここ！';
  ruler.append(badge);
}

function showResult(isCorrect) {
  answered = true;
  answerInput.disabled = true;
  if (isCorrect) {
    score += 1;
    scoreElement.textContent = score;
    message.className = 'message correct';
    message.textContent = 'せいかい！ すごいね！';
  } else {
    message.className = 'message wrong';
    message.textContent = `おしい！ こたえは ${formatCentimeters(answer / 10)} cm だよ。`;
  }
  nextButton.hidden = false;
}

answerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (answered) return;
  const text = answerInput.value.trim().replace('，', '.').replace('。', '.');
  const givenAnswer = Number(text);
  if (!Number.isFinite(givenAnswer) || text === '') {
    message.className = 'message wrong';
    message.textContent = '数字を入れてから、こたえよう。';
    return;
  }
  showResult(Math.abs(givenAnswer * 10 - answer) < 0.001);
});

nextButton.addEventListener('click', () => {
  questionNumber = questionNumber === 10 ? 1 : questionNumber + 1;
  if (questionNumber === 1) score = 0;
  scoreElement.textContent = score;
  questionNumberElement.textContent = questionNumber;
  createQuestion();
});

levelButtons.forEach((button) => {
  button.addEventListener('click', () => {
    level = button.dataset.level;
    levelButtons.forEach((item) => item.classList.toggle('active', item === button));
    score = 0;
    questionNumber = 1;
    scoreElement.textContent = score;
    questionNumberElement.textContent = questionNumber;
    createQuestion();
  });
});

rulerTypeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    rulerStep = Number(button.dataset.rulerStep);
    rulerTypeButtons.forEach((item) => item.classList.toggle('active', item === button));
    smallestTickElement.textContent = rulerStep === 1 ? '1 mm（0.1 cm）' : '2 mm（0.2 cm）';
    score = 0;
    questionNumber = 1;
    scoreElement.textContent = score;
    questionNumberElement.textContent = questionNumber;
    createQuestion();
  });
});

createQuestion();
