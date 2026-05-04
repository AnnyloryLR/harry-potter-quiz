//Array of questions for the quiz:
const questions = [
  {
    "id": 1,
    "question": "Harry Potter's wand is made of holly and contains a phoenix feather.",
    "answer": true,
    "explanation": "Harry's wand is famously holly, brother to Voldemort's yew wand, both with phoenix feather cores from Fawkes."
  },
  {
    "id": 2,
    "question": "The Weasley twins are named Fred and George.",
    "answer": true,
    "explanation": "Fred and George Weasley are the famous prankster twins."
  },
  {
    "id": 3,
    "question": "Hermione Granger is a Gryffindor.",
    "answer": true,
    "explanation": "She was sorted into Gryffindor, though the hat considered Ravenclaw."
  },
  {
    "id": 4,
    "question": "Lord Voldemort's real name is Tom Marvolo Riddle.",
    "answer": true,
    "explanation": "He is named after his father, Tom Riddle, and his grandfather, Marvolo Gaunt."
  },
  {
    "id": 5,
    "question": "There are five Harry Potter books in the original series.",
    "answer": false,
    "explanation": "There are seven books in the original Harry Potter series."
  },
  {
    "id": 6,
    "question": "Dumbledore's Patronus is a stag.",
    "answer": false,
    "explanation": "Dumbledore's Patronus is a phoenix. A stag was James Potter and Harry Potter's Patronus."
  },
  {
    "id": 7,
    "question": "Snape was a Death Eater.",
    "answer": true,
    "explanation": "Snape was a Death Eater before becoming a spy for Dumbledore."
  },
  {
    "id": 8,
    "question": "The entrance to the Chamber of Secrets is in the library.",
    "answer": false,
    "explanation": "The entrance to the Chamber of Secrets is in Moaning Myrtle's bathroom."
  },
  {
    "id": 9,
    "question": "Luna Lovegood belongs to Ravenclaw house.",
    "answer": true,
    "explanation": "Luna is a proud Ravenclaw known for her eccentric personality."
  },
  {
    "id": 10,
    "question": "Nearly Headless Nick is the Gryffindor house ghost.",
    "answer": true,
    "explanation": "Sir Nicholas de Mimsy-Porpington is the ghost for Gryffindor."
  }
]

// Variables to keep track of what question, the user's score, and which answer is correct for the current question
let questionNumber = 0;
let score = 0;
let correctAnswer = null;

// Variables to access elements on the web page
let question = document.getElementById('question');
let points = document.getElementById('points');


function nextQuestion(){

  if(questionNumber < questions.length){
    question.textContent = `question ${questions[questionNumber].id}: ${questions[questionNumber].question}`;
    correctAnswer = questions[questionNumber].answer;
    questionNumber += 1;
  } else{
    question.textContent = 'You finished the quiz!';
  }    

}

function trueButton(){

  // Check if true is the correct answer
  if(correctAnswer == true){
    // Add 1 to the score if it is correct
    score += 1;
    
  }else{
  
    let answerList = document.getElementById('wrong-answers');
    let newItem = document.createElement("li");
    let newText = document.createTextNode(questions[questionNumber -1].explanation);
    newItem.appendChild(newText);
    answerList.appendChild(newItem);

  }

  //Update the textContent of points
  points.textContent = score;
  
  // Call the nextQuestion() function to load the next question;
  nextQuestion();
}

function falseButton(){
  // Check if false is the correct answer
  if(correctAnswer == false){
    // Add 1 to the score if it is correct
    score += 1;
    
  } else{

    let answerList = document.getElementById('wrong-answers');
    let newItem = document.createElement("li");
    let newText = document.createTextNode(questions[questionNumber - 1].explanation);
    newItem.appendChild(newText);
    answerList.appendChild(newItem);
  }
}

nextQuestion();

