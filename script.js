const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");
const reply = document.getElementById("reply");
const submitReply = document.getElementById("submitReply");
const song = document.getElementById("song");

let yesSize = 20;

// NO button runs away
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  yesSize += 5;
  yesBtn.style.fontSize = yesSize + "px";
});

// YES click
yesBtn.addEventListener("click", () => {
  screen1.classList.add("hidden");
  screen2.classList.remove("hidden");
});

// May I? response
submitReply.addEventListener("click", () => {
  const text = reply.value.toLowerCase();
  if (text.includes("yes") || text.includes("ok") || text.includes("sure")) {
    screen2.classList.add("hidden");
    screen3.classList.remove("hidden");
    song.play();
  } else {
    alert("Try again 😌");
  }
});
