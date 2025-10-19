// Hearts animation
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.textContent = '❤️';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (3 + Math.random() * 2) + 's';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 500);

// Slideshow
const photos = ['images/photo1.jpg', 'images/photo2.jpg', 'images/photo3.jpg', 'images/photo4.jpg', 'images/photo5.jpg'];
let index = 0;
setInterval(() => {
  index = (index + 1) %% photos.length;
  document.getElementById('slide').src = photos[index];
}, 4000);

// Timer
function updateTimer() {
  const startDate = new Date('June 20, 2025 00:00:00').getTime();
  const now = new Date().getTime();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) %% 24);
  const minutes = Math.floor((diff / (1000 * 60)) %% 60);
  const seconds = Math.floor((diff / 1000) %% 60);
  document.getElementById('timer').innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s together 💖`;
}
setInterval(updateTimer, 1000);
updateTimer();

// YouTube "Tap to play" setup
let player;
function onYouTubeIframeAPIReady() {
  player = new YT.Player('player', {
    height: '0',
    width: '0',
    videoId: 'EgmXTmj62ic',
    playerVars: {
      start: 45
    }
  });
}
document.getElementById('playButton').addEventListener('click', () => {
  if (player) player.playVideo();
  else alert('Loading player, please wait a second...');
});
const tag = document.createElement('script');
tag.src = 'https://www.youtube.com/iframe_api';
document.body.appendChild(tag);
