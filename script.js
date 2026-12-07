/* .js files add interaction to your website */

const questions = [
    {
        question: "What is Jacq's favorite color?",
        answers: [
            { text: "Brown", correct: false },
            { text: "Navy", correct: false },
            { text: "Maroon", correct: true },
            { text: "Violet", correct: false }
        ]
    },
    {
        question: "Where does Jacq want to live in the future?",
        answers: [
            { text: "Berlin", correct: true },
            { text: "NY", correct: false },
            { text: "Jakarta", correct: false },
            { text: "Phuket", correct: false }
        ]
    },
    {
        question: "When's Jacq's birthday?",
        answers: [
            { text: "May 28", correct: false },
            { text: "May 3", correct: true },
            { text: "January 13", correct: false },
            { text: "August 11", correct: false }
        ]
    },
    {
        question: "What's Jacq's favorite drink?",
        answers: [
            { text: "Matcha", correct: false },
            { text: "Tea", correct: false },
            { text: "Coffee", correct: true },
            { text: "Milk", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();