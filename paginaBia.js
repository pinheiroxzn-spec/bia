// Controla os players
document.querySelectorAll('.track').forEach(track => {
  const audio = track.querySelector('audio');
  const playBtn = track.querySelector('.play');
  const pauseBtn = track.querySelector('.pause');

  playBtn.addEventListener('click', () => {
    // Pausar outros áudios
    document.querySelectorAll('audio').forEach(a => {
      if (a !== audio) a.pause();
    });
    audio.play();
  });

  pauseBtn.addEventListener('click', () => {
    audio.pause();
  });
});
