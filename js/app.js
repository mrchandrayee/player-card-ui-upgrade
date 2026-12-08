(() => {
  const audio = document.querySelector("#meditationAudio");
  const players = [...document.querySelectorAll(".player")];
  const status = document.querySelector(".playback-status");
  let activePlayer = null;

  function updateButtonState(player, playing) {
    const button = player.querySelector(".play-btn");
    button.classList.toggle("is-playing", playing);
    button.setAttribute("aria-pressed", String(playing));
    button.setAttribute("aria-label", playing ? "Pause meditation" : "Play meditation");
  }

  function stopAll(except = null) {
    players.forEach(player => {
      if (player !== except) updateButtonState(player, false);
    });
  }

  async function playPlayer(player) {
    stopAll(player);
    activePlayer = player;
    try {
      await audio.play();
      players.forEach(item => updateButtonState(item, item === player));
      status.textContent = `Playing Ease into Sleep in the ${player.dataset.player} player.`;
    } catch (error) {
      updateButtonState(player, false);
      status.textContent = "Audio could not be loaded. Check your internet connection and try again.";
      activePlayer = null;
    }
  }

  function pausePlayback() {
    audio.pause();
    if (activePlayer) updateButtonState(activePlayer, false);
    status.textContent = "Meditation paused.";
  }

  players.forEach(player => {
    const button = player.querySelector(".play-btn");
    button.addEventListener("click", () => {
      if (activePlayer === player && !audio.paused) {
        pausePlayback();
      } else {
        playPlayer(player);
      }
    });
  });

  audio.addEventListener("timeupdate", () => {
    if (!activePlayer || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const progress = Math.max(6, audio.currentTime / audio.duration * 100);
    const ring = activePlayer.querySelector(".progress-ring");
    if (ring) ring.style.setProperty("--progress", `${progress}%`);
  });

  audio.addEventListener("ended", () => {
    if (activePlayer) updateButtonState(activePlayer, false);
    activePlayer = null;
    status.textContent = "Meditation finished.";
  });

  audio.addEventListener("error", () => {
    if (activePlayer) updateButtonState(activePlayer, false);
    activePlayer = null;
    status.textContent = "Audio source unavailable. Please try again later.";
  });
})();