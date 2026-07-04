// ================================
// KNOWLEDGE QUEST
// ================================

const quizLevels = [

{
title:"🟢 Level 1 - HTML",
motivation:"Every expert was once a beginner—let's get started!",

questions:[

{
question:"What does HTML stand for?",
answers:[
{text:"High Text Machine Language",correct:false},
{text:"Hyper Text Markup Language",correct:true},
{text:"Hyper Transfer Markup Language",correct:false},
{text:"Home Tool Markup Language",correct:false}
]
},

{
question:"Which tag creates a hyperlink?",
answers:[
{text:"<link>",correct:false},
{text:"<a>",correct:true},
{text:"<href>",correct:false},
{text:"<url>",correct:false}
]
},

{
question:"Which tag inserts an image?",
answers:[
{text:"<picture>",correct:false},
{text:"<img>",correct:true},
{text:"<image>",correct:false},
{text:"<src>",correct:false}
]
},

{
question:"Which tag creates a paragraph?",
answers:[
{text:"<h1>",correct:false},
{text:"<p>",correct:true},
{text:"<text>",correct:false},
{text:"<para>",correct:false}
]
},

{
question:"Which HTML tag creates the largest heading?",
answers:[
{text:"<h6>",correct:false},
{text:"<head>",correct:false},
{text:"<heading>",correct:false},
{text:"<h1>",correct:true}
]
}

]

},

{

title:"🔵 Level 2 - CSS",
motivation:"You're making great progress—keep the momentum going!",

questions:[

{
question:"Which property changes text color?",
answers:[
{text:"font-color",correct:false},
{text:"text-color",correct:false},
{text:"color",correct:true},
{text:"background",correct:false}
]
},

{
question:"Which selector selects an ID?",
answers:[
{text:".",correct:false},
{text:"#",correct:true},
{text:"*",correct:false},
{text:"@",correct:false}
]
},

{
question:"Which property changes background color?",
answers:[
{text:"background-color",correct:true},
{text:"background-image",correct:false},
{text:"color",correct:false},
{text:"bgcolor",correct:false}
]
},

{
question:"Which property creates rounded corners?",
answers:[
{text:"corner-radius",correct:false},
{text:"radius",correct:false},
{text:"border-radius",correct:true},
{text:"round",correct:false}
]
},

{
question:"Which property adds space outside an element?",
answers:[
{text:"padding",correct:false},
{text:"margin",correct:true},
{text:"border",correct:false},
{text:"spacing",correct:false}
]
}

]

},

{

title:"🟡 Level 3 - JavaScript",
motivation:"This is your final challenge—give it your best!",

questions:[

{
question:"Which keyword declares a variable?",
answers:[
{text:"define",correct:false},
{text:"let",correct:true},
{text:"int",correct:false},
{text:"string",correct:false}
]
},

{
question:"Which method prints in console?",
answers:[
{text:"print()",correct:false},
{text:"console.log()",correct:true},
{text:"echo()",correct:false},
{text:"display()",correct:false}
]
},

{
question:"Which operator checks value and datatype?",
answers:[
{text:"==",correct:false},
{text:"=",correct:false},
{text:"===",correct:true},
{text:"!=",correct:false}
]
},

{
question:"Which event occurs when a button is clicked?",
answers:[
{text:"onclick",correct:true},
{text:"onhover",correct:false},
{text:"onchange",correct:false},
{text:"onsubmit",correct:false}
]
},

{
question:"JavaScript is mainly used to make websites...",
answers:[
{text:"Printable",correct:false},
{text:"Interactive",correct:true},
{text:"Offline",correct:false},
{text:"Static",correct:false}
]
}

]

}

];

// ================================
// ELEMENTS
// ================================

const welcomeScreen=document.getElementById("welcome-screen");
const quizScreen=document.getElementById("quiz-screen");
const resultScreen=document.getElementById("result-screen");

const startBtn=document.getElementById("start-btn");
const nextBtn=document.getElementById("next-btn");
const continueBtn=document.getElementById("continue-btn");

const levelTitle=document.getElementById("level-title");
const motivation=document.getElementById("motivation");

const question=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");

const progress=document.getElementById("progress-text");
const progressFill=document.getElementById("progress-fill");

const resultTitle=document.getElementById("result-title");
const scoreText=document.getElementById("score");
const resultMessage=document.getElementById("result-message");

// ================================

let currentLevel=0;
let currentQuestion=0;
let score=0;
// ================================
// START QUIZ
// ================================

startBtn.addEventListener("click", () => {

    welcomeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    loadLevel();

});

// ================================
// LOAD LEVEL
// ================================

function loadLevel() {

    currentQuestion = 0;
    score = 0;

    // Shuffle questions
    quizLevels[currentLevel].questions.sort(() => Math.random() - 0.5);

    levelTitle.innerHTML = quizLevels[currentLevel].title;
    motivation.innerHTML = quizLevels[currentLevel].motivation;

    showQuestion();

}

// ================================
// SHOW QUESTION
// ================================

function showQuestion() {

    resetState();
    nextBtn.disabled=true;

    const level = quizLevels[currentLevel];

    const current = level.questions[currentQuestion];

    question.innerHTML = current.question;

    progress.innerHTML =
        `Question ${currentQuestion + 1} of ${level.questions.length}`;

    progressFill.style.width =
        ((currentQuestion + 1) / level.questions.length) * 100 + "%";

    // Shuffle answers

    const answers = [...current.answers];

    answers.sort(() => Math.random() - 0.5);

    answers.forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer.text;

        button.classList.add("answer-btn");

        if(answer.correct){

            button.dataset.correct = "true";

        }

        button.addEventListener("click",selectAnswer);

        answerButtons.appendChild(button);

    });

}

// ================================
// RESET
// ================================

function resetState(){

    nextBtn.style.display="none";

    answerButtons.innerHTML="";

}

// ================================
// SELECT ANSWER
// ================================

function selectAnswer(e){

    const selected = e.target;

    const correct = selected.dataset.correct==="true";

    if(correct){

        selected.classList.add("correct");

        score++;

    }

    else{

        selected.classList.add("wrong");

    }

    Array.from(answerButtons.children).forEach(button=>{

        if(button.dataset.correct==="true"){

            button.classList.add("correct");

        }

        button.disabled=true;

    });

    nextBtn.style.display="block";
    nextBtn.disabled=false;

}

// ================================
// NEXT QUESTION
// ================================

nextBtn.addEventListener("click",()=>{

    currentQuestion++;

    if(currentQuestion<quizLevels[currentLevel].questions.length){

        showQuestion();

    }

    else{

        showResult();

    }

});
// ================================
// SHOW RESULT
// ================================

function showResult() {

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const totalQuestions = quizLevels[currentLevel].questions.length;
    const passScore = 3;

    scoreText.innerHTML = `Score : ${score} / ${totalQuestions}`;
    let performance = "";

if(score === 5){

    performance = "🌟 Excellent! Perfect Score!";

}
else if(score === 4){

    performance = "🎉 Great Job! Keep it up!";

}
else if(score === 3){

    performance = "👍 Well Done! You Passed.";

}
else{

    performance = "💪 Keep Practicing!";

}

    if (score >= passScore) {

       resultTitle.innerHTML =
`${quizLevels[currentLevel].title} Completed! 🎉`;

        if (currentLevel === quizLevels.length - 1) {

            resultMessage.innerHTML =
`${performance}<br><br>🏆 Congratulations! You conquered Knowledge Quest!`;

            continueBtn.innerHTML = "Play Again";

           continueBtn.onclick = () => {

    currentLevel = 0;
    currentQuestion = 0;
    score = 0;

    resultScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");

};

        } else {

            resultMessage.innerHTML =
`${performance}<br><br>Great job! Keep climbing to the next level.`;

            continueBtn.innerHTML = "Continue";

            continueBtn.onclick = () => {

                currentLevel++;

                resultScreen.classList.add("hidden");
                quizScreen.classList.remove("hidden");

                loadLevel();

            };

        }

    } else {

        resultTitle.innerHTML = "😔 Level Failed";

        resultMessage.innerHTML =
`${performance}<br><br>Don't give up—every attempt makes you better.`;

        continueBtn.innerHTML = "Retry";

        continueBtn.onclick = () => {

            resultScreen.classList.add("hidden");
            quizScreen.classList.remove("hidden");

            loadLevel();

        };

    }

}