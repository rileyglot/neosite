const tracks = [
  { title: "Mahito Yokota - Space Junk Road", src: "assets/music/space-junk-galaxy.mp3" },
  { title: "Hiroshi Yoshimura - Time After Time", src: "assets/music/time-after-time.mp3" },
  { title: "OSRS - Prospering Fortune", src: "assets/music/prospering-fortune.mp3"},
  { title: "C418 - Aria Math", src: "assets/music/aria-math.mp3" },
  { title: "Mahito Yokota - World 2 (SMG2)", src: "assets/music/world-2.mp3" },
  { title: "Toby Fox - Another Medium", src: "assets/music/another-medium.mp3" },
];
let current = 0;
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const progress = document.getElementById("progress");

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];   // swap the two items
  }
}

function loadTrack(i) {
  current = (i + tracks.length) % tracks.length;   // wraps past the ends
  audio.src = tracks[current].src;
  document.getElementById("track-title").textContent = tracks[current].title;
}

playBtn.addEventListener("click", () => {
  if (audio.paused) { audio.play(); playBtn.textContent = "⏸"; }
  else { audio.pause(); playBtn.textContent = "▶"; }
});
document.getElementById("next").addEventListener("click", () => { loadTrack(current + 1); audio.play(); });
document.getElementById("prev").addEventListener("click", () => { loadTrack(current - 1); audio.play(); });
audio.addEventListener("ended", () => { loadTrack(current + 1); audio.play(); });   // autoplay the next song

audio.addEventListener("timeupdate", () => {
  if (audio.duration) progress.value = (audio.currentTime / audio.duration) * 100;
});
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;   // drag to seek
});

audio.volume = 0.2;

shuffle(tracks);
loadTrack(0);