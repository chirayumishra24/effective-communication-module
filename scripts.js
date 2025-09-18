// Utility
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];

// Progress bar
const progressBar = $('#progressBar');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrolled = (scrollTop / docHeight) * 100;
  progressBar.style.height = Math.max(6, scrolled) + '%';
}
window.addEventListener('scroll', updateProgress);
window.addEventListener('resize', updateProgress);
updateProgress();

// Accordions
$$('.acc-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = $('#' + btn.dataset.target);
    const open = panel.style.display === 'block';
    $$('.acc-panel').forEach(p => p.style.display = 'none');
    if (!open) panel.style.display = 'block';
  });
});

// ✅ Takeaways toggle with button text + animation
const takeaways = $('#takeaways');
const takeawaysBtn = $('#showTakeawaysBtn');

takeawaysBtn.addEventListener('click', () => {
  if (takeaways.classList.contains('visible')) {
    takeaways.classList.remove('visible');
    takeaways.style.maxHeight = null;
    takeawaysBtn.textContent = 'Show Key Takeaways';
  } else {
    takeaways.classList.add('visible');
    takeaways.style.maxHeight = takeaways.scrollHeight + 'px';
    takeawaysBtn.textContent = 'Hide Key Takeaways';
  }
});

$('#showTakeawaysBtn').addEventListener('click', () => {
  $('#takeaways').scrollIntoView({ behavior: 'smooth' });
});

// Jump to quiz
$('#startQuizBtn').addEventListener('click', () => {
  $('#quizSection').scrollIntoView({ behavior: 'smooth' });
});

// Quiz
const correctAnswers = { 1: 'b', 2: 'b', 3: 'b' };
const answers = {};
$$('.q-card').forEach(q => {
  const qid = q.dataset.qid;
  q.querySelectorAll('.choice').forEach(choice => {
    choice.addEventListener('click', () => {
      answers[qid] = choice.dataset.answer;
      q.querySelectorAll('.choice').forEach(c => c.classList.remove('correct', 'incorrect'));
      if (choice.dataset.answer === correctAnswers[qid]) {
        choice.classList.add('correct');
        q.querySelector('.feedback').textContent = 'Correct!';
      } else {
        choice.classList.add('incorrect');
        q.querySelector('.feedback').textContent = 'Try again.';
      }
    });
  });
});

$('#submitQuiz').addEventListener('click', () => {
  let score = 0;
  Object.keys(correctAnswers).forEach(id => {
    if (answers[id] === correctAnswers[id]) score++;
  });
  $('#quizScore').textContent = `Score: ${score}/3`;
});

// 🌙 Dark / Light mode toggle
const modeToggle = document.createElement('button');
modeToggle.id = 'modeToggle';
modeToggle.textContent = '☀️ Light Mode';
document.body.appendChild(modeToggle);

modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  if (document.body.classList.contains('light-mode')) {
    modeToggle.textContent = '🌙 Dark Mode';
  } else {
    modeToggle.textContent = '☀️ Light Mode';
  }
});

// 🎥 Handle YouTube fallback
const ytVideo = document.getElementById("ytVideo");
const ytContainer = document.getElementById("ytContainer");
const fallbackContainer = document.getElementById("fallbackContainer");

// If YouTube iframe fails to load, switch to fallback
ytVideo.addEventListener("error", () => {
  ytContainer.style.display = "none";
  fallbackContainer.style.display = "block";
});

