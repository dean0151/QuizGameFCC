// ===============================
// QUIZ DATA (ARRAY OF OBJECTS)
// ===============================

// Each item in this array is a full question object
// The array holds multiple question objects
const questions = [
  {
    category: "Drugs",
    question: "What's the best drug?",
    choices: ["MDMA", "Cocaine", "Cannabis"],
    answer: "MDMA", // The correct answer (string)
  },
  {
    category: "Pets",
    question: "What's the best pet?",
    choices: ["Dogs", "Cats", "Rabbits"],
    answer: "Dogs",
  },
  {
    category: "Food",
    question: "What's the best food?",
    choices: ["Italian", "Mexican", "Asian"],
    answer: "Italian",
  },
  {
    category: "Cities",
    question: "What's the best city?",
    choices: ["Liverpool", "Manchester", "London"],
    answer: "Liverpool",
  },
  {
    category: "Countries",
    question: "What's the best country?",
    choices: ["England", "Australia", "America"],
    answer: "Australia",
  }
];


// ===============================
// FUNCTION 1: GET RANDOM QUESTION
// ===============================

// This function:
// 1. Takes in an array of question objects
// 2. Generates a random index based on array length
// 3. Returns ONE full question object
function getRandomQuestion(questionArr) {

  // Generate random index between 0 and (length - 1)
  const randomIndex = Math.floor(Math.random() * questionArr.length);

  // Return the entire object at that index
  return questionArr[randomIndex];
}


// ===================================
// FUNCTION 2: GET RANDOM COMPUTER CHOICE
// ===================================

// This function:
// 1. Takes in an array of choices (strings)
// 2. Generates a random index
// 3. Returns ONE string from that array
function getRandomComputerChoice(choicesArr) {

  const randomChoice = Math.floor(Math.random() * choicesArr.length);

  // Return a single string (not an object)
  return choicesArr[randomChoice];
}


// ===================================
// EXECUTION FLOW (DATA PIPELINE)
// ===================================

// STEP 1: Call function 1 → get a random question object
// This stores the RETURNED object into a variable
const randomQuestion = getRandomQuestion(questions);

// STEP 2: Use that object's .choices array
// Pass it into function 2 → get a random string choice
const randomChoice = getRandomComputerChoice(randomQuestion.choices);


// ===================================
// FUNCTION 3: COMPARE RESULTS
// ===================================

// This function does NOT generate randomness
// It ONLY compares values and returns a message
function getResults(randomQuestion, randomChoice) {

  // Compare string to string:
  // randomChoice (computer's pick)
  // randomQuestion.answer (correct answer)
  if (randomQuestion.answer === randomChoice) {
    return `The computer's choice is correct!`;
  } else {
    return `The computer's choice is wrong. The correct answer is: ${randomQuestion.answer}`;
  }
}


// ===================================
// OUTPUT SECTION (PRINT RESULTS)
// ===================================

// Print the question text
console.log(`Random Question: ${randomQuestion.question}\n`);

// Print the computer's choice
console.log(`Computer Chose: ${randomChoice}\n`);

// Call getResults and print its returned message
console.log(getResults(randomQuestion, randomChoice));