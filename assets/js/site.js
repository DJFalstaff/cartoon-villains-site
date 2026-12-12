/* Cartoon Villains: start videos marked data-play-when-visible only when they
   scroll near the screen, so they don't download with the rest of the page. */
(function () {
    var videos = document.querySelectorAll('video[data-play-when-visible]');
    if (!videos.length) return;

    function start(video) {
        video.preload = 'auto';
        var p = video.play();
        if (p && p.catch) p.catch(function () { /* autoplay blocked: the poster stays */ });
    }

    if (!('IntersectionObserver' in window)) {
        videos.forEach(start);
        return;
    }

    var seen = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                start(entry.target);
                seen.unobserve(entry.target);
            }
        });
    }, { rootMargin: '300px 0px' });

    videos.forEach(function (video) { seen.observe(video); });
})();
