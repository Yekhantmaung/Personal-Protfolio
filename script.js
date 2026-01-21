// Smooth animation on load
document.querySelectorAll(".card").forEach(card => {
  card.style.opacity = 0;
  card.style.transform = "translateY(20px)";

  setTimeout(() => {
    card.style.transition = "0.6s";
    card.style.opacity = 1;
    card.style.transform = "translateY(0)";
  }, 300);
});

const typingElement = document.getElementById('typing');
const words = [
  'Web Developer',
  'Front-End Developer',
  'Back-End Developer',
  'Full Stack Developer',
  'Freelancer'
];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = '';
let isDeleting = false;

function type() {
  currentWord = words[wordIndex];

  if (isDeleting) {
    typingElement.textContent = currentWord.substring(0, letterIndex - 1);
    letterIndex--;
  } else {
    typingElement.textContent = currentWord.substring(0, letterIndex + 1);
    letterIndex++;
  }

  if (!isDeleting && letterIndex === currentWord.length) {
    // pause at end
    setTimeout(() => isDeleting = true, 1000);
  } else if (isDeleting && letterIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(type, isDeleting ? 50 : 150);
}

type();




