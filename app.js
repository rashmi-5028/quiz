const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'Which language makes a web page interactive?', choices: ['CSS', 'HTML', 'JavaScript'], answer: 2 }
];

let index = 0, score = 0, answered = false;

const answersBox = document.getElementById('answers');
const feedback = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const scoreText = document.getElementById('score');
const progress = document.getElementById('progress');
const fill = document.getElementById('fill');

function render() {
  const q = questions[index];
  document.getElementById('question').textContent = q.text;
  progress.textContent = 'Question ' + (index + 1) + ' of ' + questions.length;
  fill.style.width = (index / questions.length * 100) + '%';
  feedback.textContent = '';
  feedback.hidden = false;
  answered = false;
  nextButton.textContent = index === questions.length - 1 ? 'Show score' : 'Next';
  answersBox.replaceChildren();

  q.choices.forEach((choice, i) => {
    const button = document.createElement('button');
    button.textContent = choice;
    button.onclick = () => choose(i);
    answersBox.append(button);
  });
}

function choose(i) {
  // Count each question only once
  if (answered) return;
  answered = true;

  const correct = questions[index].answer;
  const buttons = answersBox.querySelectorAll('button');
  buttons.forEach(b => { b.disabled = true; });
  buttons[correct].classList.add('correct');

  if (i === correct) {
    score++;
    feedback.textContent = 'Correct!';
  } else {
    buttons[i].classList.add('wrong');
    feedback.textContent = 'Incorrect. The right answer is ' + questions[index].choices[correct] + '.';
  }
}

nextButton.onclick = () => {
  // Restart after the final score is shown
  if (nextButton.textContent === 'Play again') {
    index = 0;
    score = 0;
    scoreText.textContent = '';
    render();
    return;
  }

  // Require an answer first
  if (!answered) {
    feedback.textContent = 'Please choose an answer first.';
    return;
  }

  if (index < questions.length - 1) {
    index++;
    render();
  } else {
    answersBox.replaceChildren();
    progress.textContent = 'Quiz finished';
    fill.style.width = '100%';
    document.getElementById('question').textContent = 'Your score';
    feedback.textContent = '';
    feedback.hidden = true;
    scoreText.textContent = 'Score: ' + score + ' out of ' + questions.length;
    nextButton.textContent = 'Play again';
  }
};

render();
