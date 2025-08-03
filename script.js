const startButton = document.getElementById('start-btn')
const nextButton = document.getElementById('next-btn')

const questionContainerElement = document.getElementById('question-container')
const questionElement = document.getElementById('question')
const answerButtonsElement = document.getElementById('answer-buttons')

let shuffledQuestions;
let currentQuestionsIndex;
let quizScore=0;


startButton.addEventListener('click',startGame)
nextButton.addEventListener('click',()=>{
    currentQuestionsIndex++
    setnextQuestion()
})


function startGame(){
startButton.classList.add('hide')
shuffledQuestions=questions.sort(() =>Math.random() -0.5)
currentQuestionsIndex=0;
questionContainerElement.classList.remove('hide')
setnextQuestion()
quizScore=0
}


function setnextQuestion(){
    resetState();
    showQuestion(shuffledQuestions[currentQuestionsIndex])
}


function showQuestion(question) {
    questionElement.innerText = question.question; // Fixing the Question reference
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}



function resetState(){
clearStatusClass(document.body)
nextButton.classList.add('hide')
while(answerButtonsElement.firstChild){
    answerButtonsElement.removeChild(answerButtonsElement.firstChild)
}
}


function selectAnswer(e){
    const selectedButton=e.target
    const correct=selectedButton.dataset.correct

    setStatusClass(document.body, correct);
    Array.from(answerButtonsElement.children).forEach((button)=>{
        setStatusClass(button,button.dataset.correct)
    })
    if (shuffledQuestions.length > currentQuestionsIndex +1){
        nextButton.classList.remove("hide")
    }else{
        startButton.innerText="restart"
        startButton.classList.remove("hide")
    }
    if (correct) {
    quizScore++;
}

    document.getElementById('right-answers').innerText=quizScore
}



function setStatusClass(element, correct) {
    clearStatusClass(element);
    
    // Convert 'correct' dataset string to a boolean
    if (correct === "true") {
        element.classList.add("correct");
    } else {
        element.classList.add("wrong");
    }
}



function clearStatusClass(element){
    element.classList.remove("correct")
     element.classList.remove("wrong")
}

const questions = [
    {
        question: 'What is full form of HTML?',
        answers :[
            {text:'Hyper Test Markup Language',correct:false},
            {text:'Hyper Test Markup Loader',correct:false},
            {text:'Hyper Text Markup Language',correct:true},
            {text:'Hyper Text Marcup Loader',correct:false}
        ],
    },

     {
        question: 'Which one of these is a Javascript framework?',
        answers :[
            {text: 'Python',correct:false},
            {text:'Django',correct:false},
            {text:'React',correct:true},
            {text:'Eclipse',correct:false}
        ],
    },

    {
        question: 'What is  CSS?',
        answers :[
            {text:'Cascading Style Sheet ',correct:true},
            {text:'Cursor Style Sheet',correct:false},
            {text:'Cascading Script Style',correct:false},
            {text:'Cursor Script Style',correct:false}
        ],
    },

    {
        question: 'Which programming language is often used for artificial intelligence and machine learning?',
        answers :[
            {text:'Java',correct:false},
            {text:'C++',correct:false},
            {text:'Python',correct:true},
            {text:'PHP',correct:false}
        ],
    },

     {
        question: 'Which of the following is an operating system?',
        answers :[
            {text:'Python',correct:false},
            {text:'Windows',correct:true},
            {text:'HTML',correct:false},
            {text:'SQL',correct:false}
        ],
    },

     {
        question: 'What does HTTP stand for?',
        answers :[
            {text:'Hyper Text Transfer Protocol',correct:true},
            {text:'Hyperlink Text Transfer Protocol',correct:false},
            {text:'Hyper Text Transmission Process',correct:false},
            {text:'High Transfer Text Protocol',correct:false}
        ],
    },


     {
        question: 'Which operating system is open-source?',
        answers :[
            {text:'macOS',correct:false},
            {text:'Windows',correct:false},
            {text:'Linux',correct:true},
            {text:'Solaris',correct:false}
        ],
    },

    
]

