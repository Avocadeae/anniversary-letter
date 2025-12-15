const music = document.getElementById("bgMusic");
let playing = false;

function toggleMusic() {
  playing ? music.pause() : music.play();
  playing = !playing;
}

function showFinal() {
  const screen = document.getElementById("finalScreen");
  screen.style.opacity = "1";
  screen.style.pointerEvents = "auto";
}

function closeFinal() {
  const screen = document.getElementById("finalScreen");
  screen.style.opacity = "0";
  screen.style.pointerEvents = "none";
}

function dropRoses() {
  for (let i = 0; i < 10; i++) {
    const rose = document.createElement("div");
    rose.className = "rose";
    rose.innerHTML = "🌹";
    rose.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(rose);
    setTimeout(() => rose.remove(), 3000);
  }
}

function makeSparkles() {
  for (let i = 0; i < 15; i++) {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.innerHTML = "✨";
    sparkle.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 3000);
  }
}
