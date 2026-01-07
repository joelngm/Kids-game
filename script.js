const questions = [
  { question: "What is the color of the sky?", answers: ["Blue", "Green", "Red"], correct: 0 },
  { question: "Which one is a fruit?", answers: ["Car", "Apple", "Chair"], correct: 1 },
  { question: "How many legs does a spider have?", answers: ["Six", "Eight", "Ten"], correct: 1 },
  { question: "Which animal says 'Meow'?", answers: ["Dog", "Cow", "Cat"], correct: 2 },
  { question: "What is 2 + 3?", answers: ["4", "5", "6"], correct: 1 }
];

let current = 0;
let score = 0;
let canAnswer = true;

function loadQuestion() {
  canAnswer = true;
  const q = questions[current];
  document.getElementById("question").textContent = q.question;
  document.getElementById("next-btn").style.display = "none";
  document.getElementById("result").textContent = "";
  
  // Update Progress Bar
  const progress = ((current) / questions.length) * 100;
  document.getElementById("progress-bar").style.width = `${progress}%`;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.onclick = () => checkAnswer(btn, index);
    answersDiv.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, index) {
  if (!canAnswer) return; // Prevent double-clicking
  
  canAnswer = false;
  const correctIdx = questions[current].correct;
  const buttons = document.querySelectorAll("#answers button");

  if (index === correctIdx) {
    selectedBtn.classList.add("correct");
    document.getElementById("result").textContent = "Correct! 🎉";
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    buttons[correctIdx].classList.add("correct"); // Show correct answer
    document.getElementById("result").textContent = "Keep learning! 📚";
  }

  document.getElementById("next-btn").style.display = "block";
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  document.getElementById("progress-bar").style.width = "100%";
  const percentage = (score / questions.length) * 100;
  let grade = "";
  let icon = "";

  if (percentage === 100) { grade = "A+ (Excellent!)"; icon = "🏆"; }
  else if (percentage >= 80) { grade = "A (Great job!)"; icon = "🌟"; }
  else if (percentage >= 60) { grade = "B (Good effort!)"; icon = "👍"; }
  else { grade = "C (Keep practicing!)"; icon = "📖"; }

  document.getElementById("quiz-title").textContent = "Quiz Complete!";
  document.getElementById("question").innerHTML = `
    <div style="font-size: 40px;">${icon}</div>
    You scored ${score} out of ${questions.length}<br>
    <strong>Grade: ${grade}</strong>
  `;
  document.getElementById("answers").innerHTML = `
    <button onclick="location.reload()">Try Again</button>
  `;
  document.getElementById("next-btn").style.display = "none";
  document.getElementById("result").textContent = "";
}

loadQuestion();