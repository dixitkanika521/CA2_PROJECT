

const questions = [

    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },

    {
        question: "2. Which tag is used to create a hyperlink?",
        options: [
            "link",
            "a",
            "href",
            "hyper"
        ],
        answer: 1
    },

    {
        question: "3. Which CSS property changes text color?",
        options: [
            "background",
            "font-style",
            "color",
            "text-align"
        ],
        answer: 2
    },

    {
        question: "4. Which CSS property is used to change background color?",
        options: [
            "background-color",
            "color",
            "font-color",
            "bg"
        ],
        answer: 0
    },

    {
        question: "5. Which HTML tag is used to insert an image?",
        options: [
            "picture",
            "image",
            "img",
            "src"
        ],
        answer: 2
    },

    {
        question: "6. Which keyword declares a variable in JavaScript?",
        options: [
            "int",
            "var",
            "string",
            "define"
        ],
        answer: 1
    },

    {
        question: "7. Which symbol is used for comments in JavaScript (single line)?",
        options: [
            "&lt;!-- --&gt",
            "**",
            "//",
            "##"
        ],
        answer: 2
    },

    {
        question: "8. Which method displays a message in the browser console?",
        options: [
            "console.log()",
            "print()",
            "display()",
            "message()"
        ],
        answer: 0
    },

    {
        question: "9. Which HTML tag is used to create an unordered list?",
        options: [
            "&lt;ol&gt;",
            "&lt;li&gt;",
            "&lt;ul&gt;",
            "&lt;list&gt;"
        ],
        answer: 2
    },

    {
        question: "10. Which CSS layout system is useful for arranging items in rows or columns?",
        options: [
            "Flexbox",
            "Alert",
            "Prompt",
            "Script"
        ],
        answer: 0
    }

];


// GET HTML ELEMENTS

const quizContainer = document.getElementById("quiz-container");
const answeredText = document.getElementById("answered");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const result = document.getElementById("result");

let submitted = false;


// DISPLAY QUESTIONS

function displayQuestions() {

    quizContainer.innerHTML = "";

    questions.forEach((q, index) => {

        let questionHTML = `
            <div class="question-card" id="question-${index}">

                <h3>${q.question}</h3>

                ${q.options.map((option, i) => `
                    <label class="option">
                        <input
                            type="radio"
                            name="question${index}"
                            value="${i}"
                            onchange="updateProgress()">

                        ${option}
                    </label>
                `).join("")}

                <p class="feedback"></p>

            </div>
        `;

        quizContainer.innerHTML += questionHTML;

    });

}


// UPDATE PROGRESS BAR

function updateProgress() {

    if (submitted) return;

    let answered = 0;

    questions.forEach((q, index) => {

        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        if (selected) {
            answered++;
        }

    });

    let percentage = (answered / questions.length) * 100;

    answeredText.innerText = answered + "/10";

    progressBar.style.width = percentage + "%";

    progressText.innerText =
        Math.round(percentage) + "% Completed";

}


// SUBMIT QUIZ

function submitQuiz() {

    if (submitted) return;

    let score = 0;

    questions.forEach((q, index) => {

        const card = document.getElementById(
            `question-${index}`
        );

        const selected = card.querySelector(
            `input[name="question${index}"]:checked`
        );

        const options = card.querySelectorAll(".option");

        const feedback = card.querySelector(".feedback");

        if (selected && Number(selected.value) === q.answer) {

            score++;

            feedback.innerText = "✓ Correct Answer!";

            feedback.style.color = "green";

        } else {

            feedback.innerText =
                "✗ Correct answer: " + q.options[q.answer];

            feedback.style.color = "red";

        }

        // HIGHLIGHT CORRECT AND WRONG OPTIONS

        options.forEach((option, i) => {

            if (i === q.answer) {
                option.classList.add("correct");
            }

            if (
                selected &&
                Number(selected.value) === i &&
                Number(selected.value) !== q.answer
            ) {
                option.classList.add("wrong");
            }

            option.querySelector("input").disabled = true;

        });

    });


    // CALCULATE RESULT

    let percentage = (score / questions.length) * 100;

    document.getElementById("score").innerText =
        score + "/10";

    document.getElementById("percentage").innerText =
        "Your Score: " + percentage + "%";

    let message = "";

    if (percentage >= 80) {
        message = "Excellent! You have done a great job! 🏆";
    }

    else if (percentage >= 60) {
        message = "Very Good! Keep learning! 🌟";
    }

    else if (percentage >= 40) {
        message = "Good Attempt! Practice more! 👍";
    }

    else {
        message = "Keep Practicing! You can improve! 💪";
    }

    document.getElementById("message").innerText = message;

    document.getElementById("status").innerText = "Completed";

    document.getElementById("submit-btn").disabled = true;

    document.getElementById("result").classList.remove("hidden");

    submitted = true;

    // SCROLL TO RESULT

    result.scrollIntoView({
        behavior: "smooth"
    });

}


// RESTART QUIZ

function restartQuiz() {

    submitted = false;

    result.classList.add("hidden");

    document.getElementById("submit-btn").disabled = false;

    document.getElementById("status").innerText = "In Progress";

    answeredText.innerText = "0/10";

    progressBar.style.width = "0%";

    progressText.innerText = "0% Completed";

    displayQuestions();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// START QUIZ

displayQuestions();
