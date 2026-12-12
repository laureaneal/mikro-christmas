const button = document.querySelector('#music-toggle');
const label = button.querySelector('.music-label');
const track = new Audio(new URL(
  './natal.mp3',
  import.meta.url,
).href);

track.preload = 'none';
track.volume = 0.65;
track.loop = true;

function updateButton(isPlaying) {
  button.setAttribute('aria-pressed', String(isPlaying));
  label.textContent = isPlaying ? 'Pausar música' : 'Ativar música';
}

button.addEventListener('click', async () => {
  if (!track.paused) {
    track.pause();
    updateButton(false);
    return;
  }

  try {
    await track.play();
    updateButton(true);
  } catch (error) {
    label.textContent = 'Não foi possível tocar';
    console.error('Não foi possível reproduzir o áudio natalino.', error);
  }
});
