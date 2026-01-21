const questions = [
    {
        question: "Which language runs in a web browser?",
        answers:[
            {text: "Java", correct: false},
            {text: "C", correct: false},
            {text: "Javascript", correct: true}
        ]
    },
    {
        question: "What does CSS stand for?",
        answers:[
            {text: "Computing Style Sheet",correct: false},
            {text: "Cascading Style Sheet",correct: true},
            {text: "Cascade Style Sheets", correct: false}
        ]
    },
    {
        question: "Which tag is used in" 
    }
]
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("anwer-buttons");
const nextButton = document.getElementById("next-btn");

let CurrentQuestion = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerText = "Next Question";
    showQuestion();
}

function showQuestion(){
    resetstate();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText=answerButtons.text;
    nextButton.classList.add("btn");
}