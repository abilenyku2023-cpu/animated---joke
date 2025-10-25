document.getElementById("showPunchline").addEventListener("click", function() {
  // Reveal punchline
  document.getElementById("punchline").classList.remove("hidden");

  // Change background color
  document.body.style.backgroundColor = "#ffe4b5";

  // Switch image
  document.getElementById("jokeImage").src = "punchline.png";

  // Animate punchline
  const punchline = document.getElementById("punchline");
  punchline.style.transform = "scale(1.5)";
  punchline.style.color = "red";

  // Reset animation after delay
  setTimeout(() => {
    punchline.style.transform = "scale(1)";
    punchline.style.color = "#2e8b57";
  }, 1500);
});