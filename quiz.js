const quizQuestions = [
    {
        question: "Which company developed JavaScript?",
        answer: "Netscape"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which method is used to remove the last element of an array?",
        answer: "pop"
    },
    {
        question: "Which operator is used for multiplication in JavaScript?",
        answer: "*"
    },
    {
        question: "Which method is used to convert a string into uppercase letters?",
        answer: "toUpperCase"
    }
];

function runQuiz() {
    let score = 0; 

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase()) {
            score++;
            alert("Correct!");
        }
        else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();
