const questions = [
  { option1: "Be invisible", option2: "Fly" },
  { option1: "Live in space", option2: "Live underwater" },
  { option1: "Only eat pizza", option2: "Only eat burgers" },
  { option1: "Have super strength but lose ability to swim", option2: "Have super speed" },
  { option1: "Speak all languages but lose regional one", option2: "Play all instruments but lose ability to speak" }
];

let currentIndex = 0;

const option1Btn = document.getElementById("option1");
const option2Btn = document.getElementById("option2");
const nextBtn = document.getElementById("next-btn");

function loadQuestion(index) {
  const q = questions[index];
  option1Btn.textContent = q.option1;
  option2Btn.textContent = q.option2;
}

option1Btn.addEventListener("click", () => alert(`You chose: ${option1Btn.textContent}`));
option2Btn.addEventListener("click", () => alert(`You chose: ${option2Btn.textContent}`));

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % questions.length;
  loadQuestion(currentIndex);
});

loadQuestion(currentIndex);
