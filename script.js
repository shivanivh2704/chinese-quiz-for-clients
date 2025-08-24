const allQuestions = [
  { question: "Hello!", answer: "ni hao", characters: ["ni", "hao", "ma", "xie xie", "dui bu qi"] },
  { question: "Good morning!", answer: "zao shang hao", characters: ["zao shang hao", "ni hao", "wan shang hao"] },
  { question: "Good night!", answer: "wan an", characters: ["wan an", "zao shang hao", "ni hao"] },
  { question: "Thank you!", answer: "xie xie", characters: ["xie xie", "dui bu qi", "ni hao", "qing"] },
  { question: "You’re welcome.", answer: "bu ke qi", characters: ["bu ke qi", "xie xie", "dui bu qi"] },
  { question: "Sorry!", answer: "dui bu qi", characters: ["dui bu qi", "xie xie", "mei guan xi"] },
  { question: "Please.", answer: "qing", characters: ["qing", "xie xie", "bu ke qi"] },
  { question: "How are you?", answer: "ni hao ma", characters: ["ni", "hao", "ma"] },
  { question: "I’m fine, thank you.", answer: "wo hen hao xie xie", characters: ["wo", "hen", "hao", "xie xie"] },
  { question: "What is your name?", answer: "ni jiao shen me ming zi", characters: ["ni", "jiao", "shen me", "ming zi"] },
  { question: "My name is Li.", answer: "wo jiao li", characters: ["wo", "jiao", "li"] },
  { question: "Yes", answer: "shi", characters: ["shi", "bu", "xie xie"] },
  { question: "No", answer: "bu", characters: ["bu", "shi", "xie xie"] },
  { question: "I want water.", answer: "wo yao shui", characters: ["wo", "yao", "shui"] },
  { question: "I don’t want tea.", answer: "wo bu yao cha", characters: ["wo", "bu", "yao", "cha"] },
  { question: "How much is this?", answer: "zhe ge duo shao qian", characters: ["zhe ge", "duo shao", "qian"] },
  { question: "It’s too expensive!", answer: "tai gui le", characters: ["tai", "gui", "le"] },
  { question: "Can you make it cheaper?", answer: "ke yi pian yi ma", characters: ["ke yi", "pian yi", "ma"] },
  { question: "I’ll buy this.", answer: "wo yao mai zhe ge", characters: ["wo", "yao", "mai", "zhe ge"] },
  { question: "Do you sell apples?", answer: "ni men mai ping guo ma", characters: ["ni men", "mai", "ping guo", "ma"] },
  { question: "One apple, please.", answer: "yao yi ge ping guo", characters: ["yao", "yi ge", "ping guo"] },
  { question: "Two cups of water.", answer: "liang bei shui", characters: ["liang", "bei", "shui"] },
  { question: "I don’t have money.", answer: "wo mei you qian", characters: ["wo", "mei you", "qian"] },
  { question: "Where is the shop?", answer: "shang dian zai na li", characters: ["shang dian", "zai", "na li"] },
  { question: "I am going to the shop.", answer: "wo qu shang dian", characters: ["wo", "qu", "shang dian"] },
  { question: "Waiter, I want tea.", answer: "fu wu yuan, wo yao cha", characters: ["fu wu yuan", "wo", "yao", "cha"] },
  { question: "How much for this apple?", answer: "zhe ge ping guo duo shao qian", characters: ["zhe ge", "ping guo", "duo shao", "qian"] },
  { question: "I’ll give you 20 yuan.", answer: "wo gei ni er shi yuan", characters: ["wo", "gei ni", "er shi yuan"] },
  { question: "Here is the money.", answer: "gei ni qian", characters: ["gei ni", "qian"] },
  { question: "Thank you very much!", answer: "fei chang xie xie", characters: ["fei chang", "xie xie"] }
];

let selectedQuestions = [];
let currentQuestion = 0;
let score = 0;

const dropArea = document.getElementById("dropArea");
const charactersDiv = document.getElementById("characters");
const questionText = document.getElementById("question");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("scoreDisplay");
const correctAnswerDisplay = document.getElementById("correctAnswer");
const restartBtn = document.getElementById("restartQuiz");

function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function startQuiz() {
  selectedQuestions = shuffleArray(allQuestions);
  currentQuestion = 0;
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;
  restartBtn.style.display = "none";
  loadQuestion(currentQuestion);
}

function loadQuestion(index) {
  dropArea.innerHTML = "";
  charactersDiv.innerHTML = "";
  feedback.textContent = "";
  correctAnswerDisplay.textContent = "";

  const q = selectedQuestions[index];
  questionText.textContent = q.question;

  const shuffledChars = shuffleArray([...q.characters]);

  shuffledChars.forEach(char => {
    const el = document.createElement("div");
    el.className = "char";
    el.textContent = char;
    el.setAttribute("draggable", true);

    el.addEventListener("dragstart", dragStart);
    el.addEventListener("click", () => {
      moveToAnswerBox(char);
      el.remove();
    });

    charactersDiv.appendChild(el);
  });
}

function moveToAnswerBox(char) {
  const el = document.createElement("div");
  el.className = "char";
  el.textContent = char;
  el.setAttribute("draggable", true);
  el.addEventListener("dragstart", dragStart);
  el.addEventListener("click", () => {
    el.remove();
    const original = document.createElement("div");
    original.className = "char";
    original.textContent = char;
    original.setAttribute("draggable", true);
    original.addEventListener("dragstart", dragStart);
    original.addEventListener("click", () => {
      moveToAnswerBox(char);
      original.remove();
    });
    charactersDiv.appendChild(original);
  });
  dropArea.appendChild(el);
}

function dragStart(e) {
  e.dataTransfer.setData("text", e.target.innerText);
  e.dataTransfer.effectAllowed = "move";
}

dropArea.addEventListener("dragover", e => e.preventDefault());

dropArea.addEventListener("drop", e => {
  e.preventDefault();
  const char = e.dataTransfer.getData("text");
  const dragged = [...charactersDiv.children].find(c => c.textContent === char);
  if (dragged) dragged.remove();
  moveToAnswerBox(char);
});

function checkAnswer() {
  const userAnswer = Array.from(dropArea.querySelectorAll(".char")).map(el => el.textContent).join(" ");
  const correct = selectedQuestions[currentQuestion].answer;

  if (userAnswer === correct) {
    feedback.textContent = "✅ Correct!";
    feedback.style.color = "green";
    score++;
  } else {
    feedback.textContent = "❌ Wrong!";
    feedback.style.color = "red";
    correctAnswerDisplay.textContent = `Correct answer: ${correct}`;
  }
  scoreDisplay.textContent = `Score: ${score}`;
}

function nextQuestion() {
  if (currentQuestion < selectedQuestions.length - 1) {
    currentQuestion++;
    loadQuestion(currentQuestion);
  } else {
    questionText.textContent = "🎉 Quiz Finished!";
    charactersDiv.innerHTML = "";
    dropArea.innerHTML = "";
    feedback.textContent = `You scored ${score} out of ${selectedQuestions.length}`;
    feedback.style.color = "blue";
    correctAnswerDisplay.textContent = "";
    restartBtn.style.display = "inline-block";
  }
}

restartBtn.addEventListener("click", startQuiz);

startQuiz();
