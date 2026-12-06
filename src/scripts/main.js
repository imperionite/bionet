import "../styles/typewiter.css";

const typewriter = document.querySelector("[data-typewriter]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (typewriter) {
  const phrases = [
    "Backend Development",
    "RESTful API Engineering",
    "Frontend Development",
    "Database Integration & Data Persistence",
    "System Design Exploration",
    "Problem-Solving",
    "Collaboration",
  ];

  const finalText = "Software Development & Engineering";

  const typeSpeed = 65;
  const pauseDuration = 1500;
  const fadeDuration = 500;

  let phraseIndex = 0;
  let characterIndex = 0;
  let completedCycles = 0;

  function type() {
    if (reducedMotion.matches) {
      typewriter.textContent = finalText;
      return;
    }

    const currentPhrase = phrases[phraseIndex];

    // Type the phrase character by character
    if (characterIndex < currentPhrase.length) {
      characterIndex++;

      typewriter.textContent = currentPhrase.slice(0, characterIndex);

      setTimeout(type, typeSpeed);
      return;
    }

    // Pause before fading out
    setTimeout(() => {
      if (reducedMotion.matches) {
        typewriter.textContent = finalText;
        return;
      }

      typewriter.classList.add("is-fading");

      // Wait for the fade-out animation
      setTimeout(() => {
        phraseIndex++;

        // Check if one complete cycle has finished
        if (phraseIndex >= phrases.length) {
          completedCycles++;
          phraseIndex = 0;
        }

        // Stop after two complete cycles
        if (completedCycles >= 2) {
          typewriter.textContent = finalText;
          typewriter.classList.remove("is-fading");
          typewriter.classList.add("is-final");
          return;
        }

        // Prepare the next phrase
        characterIndex = 0;
        typewriter.textContent = "";
        typewriter.classList.remove("is-fading");

        setTimeout(type, 250);
      }, fadeDuration);
    }, pauseDuration);
  }

  if (reducedMotion.matches) {
    typewriter.textContent = finalText;
  } else {
    typewriter.textContent = "";
    setTimeout(type, 500);
  }
}
