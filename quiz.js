const quizData = [
    {
        question: "What does HTML stand for?",
        answers: ["Hyper Text Markup Language", "Hot Mail", "How to Make Lasagna", "Hyperlinks and Text Markup Language"],
        correct: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used for styling web pages?",
        answers: ["HTML", "JQuery", "CSS", "Python"],
        correct: "CSS"
    },
    {
        question: "Which is not a JavaScript framework?",
        answers: ["React", "Angular", "Vue", "Django"],
        correct: "Django"
    },
    {
        question: "Inside which HTML element do we put JavaScript?",
        answers: ["<js>", "<scripting>", "<script>", "<javascript>"],
        correct: "<script>"
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('next-btn');
const timerEl = document.getElementById('time');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const scoreEl = document.getElementById('score');
const totalEl = document.getElementById('total');
const restartBtn = document.getElementById('restart-btn');

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    quizContainer.classList.remove('hide');
    resultContainer.classList.add('hide');
    showQuestion();
}

function showQuestion() {
    resetState();
    startTimer();

    const currentQ = quizData[currentQuestion];
    questionEl.textContent = currentQ.question;

    currentQ.answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer;
        button.classList.add('answer-btn');
        button.addEventListener('click', selectAnswer);
        answersEl.appendChild(button);
    });
}

function resetState() {
    clearInterval(timer);
    timeLeft = 15;
    timerEl.textContent = timeLeft;
    nextBtn.style.display = 'none';
    answersEl.innerHTML = '';
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;
        if(timeLeft === 0) {
            clearInterval(timer);
            selectAnswer(null);
        }
    }, 1000);
}

function selectAnswer(e) {
    clearInterval(timer);
    const selectedBtn = e ? e.target : null;
    const currentQ = quizData[currentQuestion];

    if(selectedBtn && selectedBtn.textContent === currentQ.correct) {
        score++;
        selectedBtn.style.backgroundColor = '#2ecc71';
    } else if(selectedBtn) {
        selectedBtn.style.backgroundColor = '#e74c3c';
        // Highlight correct answer
        Array.from(answersEl.children).forEach(btn => {
            if(btn.textContent === currentQ.correct){
                btn.style.backgroundColor = '#2ecc71';
            }
        });
    } else {
        // Time ran out, highlight correct
        Array.from(answersEl.children).forEach(btn => {
            if(btn.textContent === currentQ.correct){
                btn.style.backgroundColor = '#2ecc71';
            }
        });
    }

    nextBtn.style.display = 'inline-block';
}

nextBtn.addEventListener('click', () => {
    currentQuestion++;
    if(currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizContainer.classList.add('hide');
    resultContainer.classList.remove('hide');
    scoreEl.textContent = score;
    totalEl.textContent = quizData.length;
}

restartBtn.addEventListener('click', startQuiz);

startQuiz();
