(() => {
    const video = document.getElementById('christmas-hero-video');
    const play = document.getElementById('christmas-hero-play');
    const replay = document.getElementById('christmas-hero-replay');

    video.addEventListener('ended', () => {
        replay.hidden = false;
    });

    for (const button of [play, replay]) {
        button.addEventListener('click', async () => {
            button.hidden = true;
            try {
                // Playing an ended video starts it from the beginning.
                await video.play();
            } catch {
                button.hidden = false;
            }
        });
    }
})();
