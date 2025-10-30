// Data soal: emoji + jawaban (case-insensitive saat dicek)
const questions = [
    { emoji: "👍🏻🌎", answer: "Sukabumi" },
    { emoji: "💡🆖", answer: "Lampung" },
    { emoji: "⚽ℹ", answer: "Bali" },
    { emoji: "❌ 3", answer: "Salatiga" },
    { emoji: "🔙 🍼", answer: "Bekasi" }
];

let currentQuestion = 0;
let score = 0;

const emojiDisplay = document.getElementById("emojiDisplay");
const answerForm = document.getElementById("answerForm");
const userAnswerInput = document.getElementById("userAnswer");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");

// Tampilkan soal pertama
showQuestion();

function showQuestion() {
    if (currentQuestion < questions.length) {
        emojiDisplay.textContent = questions[currentQuestion].emoji;
        feedbackEl.textContent = "";
        userAnswerInput.value = "";
        nextBtn.style.display = "none";
    } else {
        // Kuis selesai
        emojiDisplay.textContent = "🎉";
        feedbackEl.innerHTML = `<strong>Game Selesai!</strong><br>Skor akhirmu: ${score}/${questions.length}`;
        userAnswerInput.style.display = "none";
        document.querySelector(".btn-submit").style.display = "none";
        nextBtn.style.display = "none";
    }
}

answerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const userAnswer = userAnswerInput.value.trim().toLowerCase();
    const correctAnswer = questions[currentQuestion].answer.toLowerCase();

    if (userAnswer === correctAnswer) {
        feedbackEl.textContent = "✅ Benar!";
        feedbackEl.style.color = "#4caf50";
        score++;
        scoreEl.textContent = score;
    } else {
        feedbackEl.innerHTML = `❌ Salah! Jawaban yang benar: <em>${questions[currentQuestion].answer}</em>`;
        feedbackEl.style.color = "#f44336";
    }

    nextBtn.style.display = "inline-block";
});

nextBtn.addEventListener("click", function () {
    currentQuestion++;
    showQuestion();
});