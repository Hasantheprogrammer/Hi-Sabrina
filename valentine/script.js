const card = document.getElementById("card");
const music = document.getElementById("music");

const photos = ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"];

function start() {
  music.play();
  typeText("You make my world pink and happy,MY LOVE 💗", showPhotos);
}

function typeText(text, callback) {
  let i = 0;
  card.innerHTML = "<h1 id='type'></h1>";
  const t = document.getElementById("type");
  const typing = setInterval(() => {
    t.innerHTML += text.charAt(i);
    i++;
    if (i === text.length) {
      clearInterval(typing);
      setTimeout(callback, 800);
    }
  }, 70);
}

let idx = 0;
function showPhotos() {
  card.innerHTML = `
    <h1>Our Sweet Moments 🍓</h1>
    <img id="photo" src="${photos[0]}" alt="Sweet moment">
    <p>I cherish every one of them. 💕</p>
  `;
  setInterval(() => {
    idx = (idx + 1) % photos.length;
    document.getElementById("photo").src = photos[idx];
  }, 3000);
  setTimeout(showLetter, 15000);
}

function showLetter() {
  card.innerHTML = `
    <h1>Secret Love Letter 💌</h1>
    <p>Every smile of yours is my favorite view.<br>
    I promise to care for you always 💖</p>
    <button onclick="showQuestion()">Next 💗</button>
  `;
}

function showQuestion() {
  card.innerHTML = `
    <h1>Would you like to spend the rest of Valentine's with me? 💘</h1>
    <p>Be my Valentine forever? 🌸</p>
    <button id="yesBtn">YES 💖</button>
    <button id="noBtn" class="secondary">NO 😤</button>
  `;
  const noBtn = document.getElementById("noBtn");
  noBtn.onmouseover = moveNo;
  noBtn.ontouchstart = moveNo;

  document.getElementById("yesBtn").onclick = () => {
    card.innerHTML = `
      <h1>YAAAAAAYYYYYY 😍🎀</h1>
      <p>Now,You are my forever Valentine 💞</p>
      <p>I LOVE YOUUUU MY SABRINAAAAA 💗</p>
    `;
    hearts();
    fireworks();
  };

  function moveNo() {
    noBtn.style.left = Math.random() * 200 + "px";
    noBtn.style.top = Math.random() * 200 + "px";
    noBtn.style.position = "absolute";
  }
}

function hearts() {
  setInterval(() => {
    const h = document.createElement("div");
    h.className = "heart";
    h.innerHTML = "💖";
    h.style.left = Math.random() * window.innerWidth + "px";
    h.style.bottom = "0";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 4000);
  }, 200);
}

function fireworks() {
  setInterval(() => {
    for (let i = 0; i < 20; i++) {
      const s = document.createElement("div");
      s.className = "spark";
      s.style.left = Math.random() * window.innerWidth + "px";
      s.style.top = Math.random() * window.innerHeight + "px";
      s.style.setProperty("--x", Math.random() * 200 - 100 + "px");
      s.style.setProperty("--y", Math.random() * 200 - 100 + "px");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 800);
    }
  }, 1000);
}
