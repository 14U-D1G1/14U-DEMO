window.addEventListener('load', () => {
    const loadingVideo = document.getElementById('loading-video');
    const bgMusic = document.getElementById('bg-music');
    const audioToggle = document.getElementById('audio-toggle');
    const enterLink = document.getElementById('enter-link');

    // 1. Try to autoplay music immediately
    bgMusic.play().then(() => {
        audioToggle.textContent = "🔊 Mute";
    }).catch(error => {
        audioToggle.textContent = "🔇 Unmute";
    });

    // 2. Handle Mute/Unmute button clicks
    audioToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            audioToggle.textContent = "🔊 Mute";
        } else {
            bgMusic.pause();
            audioToggle.textContent = "🔇 Unmute";
        }
    });

    // 3. Reveal the image button when the video ends
    loadingVideo.addEventListener('ended', () => {
        enterLink.classList.remove('hidden');
        enterLink.classList.add('visible');
    });
});