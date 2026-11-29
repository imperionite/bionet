const typewriter = document.querySelector("[data-typewriter]");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (typewriter && !reducedMotion.matches) {
  const phrases = [
    "Backend Development",
    "RESTful API Engineering",
    "Frontend Development",
    "Database Design",
    "Exploring System Design & Software Evaluation",
    "Problem-Solving",
    "Collaboration",
  ];

  let phraseIndex = 0;
  let characterIndex = phrases[0].length;
  let deleting = false;

  const typeSpeed = 75;
  const deleteSpeed = 40;
  const pauseDuration = 1800;

  function type() {
    if (reducedMotion.matches) return;

    const currentPhrase = phrases[phraseIndex];

    if (!deleting) {
      characterIndex++;

      typewriter.textContent = currentPhrase.slice(0, characterIndex);

      if (characterIndex >= currentPhrase.length) {
        deleting = true;
        setTimeout(type, pauseDuration);
        return;
      }

      setTimeout(type, typeSpeed);
      return;
    }

    characterIndex--;

    typewriter.textContent = currentPhrase.slice(0, characterIndex);

    if (characterIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;

      setTimeout(type, 350);
      return;
    }

    setTimeout(type, deleteSpeed);
  }

  setTimeout(type, pauseDuration);
}
