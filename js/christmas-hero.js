(() => {
    const video = document.getElementById('christmas-hero-video');
    const replay = document.getElementById('christmas-hero-replay');

    video.addEventListener('ended', () => {
        replay.hidden = false;
    });

    replay.addEventListener('click', async () => {
        replay.hidden = true;
        video.currentTime = 0;
        try {
            await video.play();
        } catch {
            replay.hidden = false;
        }
    });

    async function startVideo() {
        // The splash covers the hero on the first visit. Let it clear before autoplay starts.
        const splash = document.getElementById('splash-screen');
        const fade = splash.getAnimations().find(animation => animation.animationName === 'splashFadeOut');
        if (fade) await fade.finished.catch(() => {});

        video.src = video.dataset.src;
    }

    startVideo();
})();
