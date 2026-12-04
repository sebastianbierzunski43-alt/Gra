
/* BRAWL ARENA - KUKIRIN MUSIC */

(function () {
    if (window.__p53) return;
    window.__p53 = true;

    const music = new Audio('assets/music/okekel-miniman.mp3');

    music.preload = 'auto';
    music.loop = true;

    let riding = false;
    let roundNeedsStart = true;
    let roundToken = 0;

    function onKukirin() {
        return !!(
            G && G.ku &&
            P && P.rd &&
            !P.dead &&
            !G.over &&
            state === 'play'
        );
    }

    function playMusic() {
        const token = roundToken;

        if (roundNeedsStart) {
            if (music.readyState < 1) {
                music.addEventListener('loadedmetadata', function () {
                    if (token !== roundToken || !onKukirin()) return;

                    music.currentTime = 11;
                    roundNeedsStart = false;
                    riding = true;
                    music.play().catch(() => {});
                }, { once: true });

                return;
            }

            music.currentTime = 11;
            roundNeedsStart = false;
        }

        riding = true;
        music.play().catch(() => {});
    }

    function syncMusic() {
        const active = onKukirin();

        if (active && !riding) {
            playMusic();
        } else if (!active && riding) {
            riding = false;
            music.pause();
        }
    }

    const oldStartGame = startGame;

    startGame = function () {
        const result = oldStartGame.apply(this, arguments);

        if (G && G.ku) {
            roundToken++;
            riding = false;
            roundNeedsStart = true;
            music.pause();
        }

        return result;
    };

    const oldUpdate = update;

    update = function (dt) {
        oldUpdate.apply(this, arguments);
        syncMusic();
    };

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            music.pause();
        } else if (riding && onKukirin()) {
            music.play().catch(() => {});
        }
    });

    window.addEventListener('pagehide', () => music.pause());
    // OBSŁUGA PAUZY I MENU

const oldPauseGame = pauseGame;

pauseGame = function () {
    oldPauseGame.apply(this, arguments);

    riding = false;
    music.pause();
};

// WZNÓW
document.getElementById('resume').addEventListener('click', () => {
    if (onKukirin()) {
        syncMusic();
    }
});

// MENU
function stopKukirinMusic() {
    riding = false;
    music.pause();
    roundNeedsStart = true;
}

document.getElementById('quit').addEventListener('click', stopKukirinMusic);
document.getElementById('tomenu').addEventListener('click', stopKukirinMusic);
})();
