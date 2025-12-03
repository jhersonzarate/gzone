// 🎵 Control de música de fondo 🎵
document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById("playMusicBtn");
    const music = document.getElementById("bgMusic");
    let isPlaying = false;

    if (playBtn && music) {
        playBtn.addEventListener("click", () => {
            if (!isPlaying) {
                music.play();
                playBtn.innerHTML = '<i class="fas fa-stop"></i>';
                isPlaying = true;
            } else {
                music.pause();
                playBtn.innerHTML = '<i class="fas fa-music"></i>';
                isPlaying = false;
            }
        });
    }
});