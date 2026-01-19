// Lightbox Gallery
function openLightbox(img) {
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = img.src;
}
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

// Compliment Generator
const compliments = [
  "Prissie, you make my world brighter 🌟",
  "I’m so lucky to have you, Prissie 💕",
  "You’re my favorite person ever, Prissie 🥰",
  "Life is better with you, Prissie 🌸",
  "You’re my dream come true, Prissie 💖"
];
function newCompliment() {
  const random = compliments[Math.floor(Math.random() * compliments.length)];
  document.getElementById("compliment").textContent = random;
}
// Ensure background music plays (handles autoplay restrictions)
window.addEventListener("load", () => {
  const music = document.getElementById("bg-music");
  if (music) {
    music.play().catch(() => {
      // Some browsers block autoplay until user interacts
      document.body.addEventListener("click", () => music.play(), { once: true });
    });
  }
});