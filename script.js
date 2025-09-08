// Select all drum buttons and audio elements
const buttons = document.querySelectorAll(".drum");
const audios = document.querySelectorAll("audio");
const drumContainer = document.querySelector(".drum-kit");

// Function to play audio and animate button
function playAudio(keyCode) {
  // Find audio by data-key
  const audio = [...audios].find((a) => a.dataset.key === keyCode.toString());

  // Find the corresponding button using its data-key
  const button = [...buttons].find((b) => b.dataset.key === keyCode.toString());

  if (!audio) {
    console.log("No audio found for key:", keyCode);
    return; // Stop if no audio
  }

  // Reset playback so it can be triggered rapidly
  audio.currentTime = 0;
  audio.play();

  // Animate button
  if (button) {
    button.classList.add("playing");
  }
}

// Remove animation after transition ends
function removeTransition(e) {
  this.classList.remove("playing");
}

// Listen for key presses
window.addEventListener("keydown", function (e) {
  playAudio(e.keyCode);
});

// Listen for mouse clicks (event delegation)
drumContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("drum")) {
    const keyCode = e.target.dataset.key;
    playAudio(keyCode);
  }
});

// Add transitionend to remove animation
buttons.forEach(function (button) {
  button.addEventListener("transitionend", removeTransition);
});
