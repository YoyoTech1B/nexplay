
"use strict";

const FILM = {
    title: "The General",
    year: 1926,

    // Wikimedia Commons hosted video
    stream:
        "https://commons.wikimedia.org/wiki/Special:Redirect/file/The_General_1926_720p.webm",

    source:
        "https://commons.wikimedia.org/wiki/File:The_General_1926_720p.webm",

    progressKey:
        "nexplay_general_1926_progress"
};

const watchButton = document.getElementById("watch-button");
const closeButton = document.getElementById("close-player");
const playerSection = document.getElementById("player-section");
const video = document.getElementById("movie-player");
const statusText = document.getElementById("player-status");

let saveProgressTimer = null;

function getSavedProgress() {
    try {
        return Number(localStorage.getItem(FILM.progressKey)) || 0;
    } catch (error) {
        return 0;
    }
}

function saveProgress() {
    if (!video || !Number.isFinite(video.currentTime)) return;

    try {
        if (video.ended) {
            localStorage.removeItem(FILM.progressKey);
        } else if (video.currentTime > 2) {
            localStorage.setItem(
                FILM.progressKey,
                String(video.currentTime)
            );
        }
    } catch (error) {
        console.warn("Could not save playback progress.", error);
    }
}

function openMovie() {
    playerSection.hidden = false;

    statusText.textContent =
        "Connecting to Wikimedia Commons. The original video is approximately 1.6 GB, so initial buffering may take time.";

    video.pause();
    video.src = FILM.stream;
    video.load();

    const savedPosition = getSavedProgress();

    video.onloadedmetadata = () => {
        if (
            savedPosition > 10 &&
            savedPosition < video.duration - 10
        ) {
            video.currentTime = savedPosition;

            statusText.textContent =
                "Your previous position has been restored.";
        } else {
            statusText.textContent =
                "Stream loaded. Press Play to start watching.";
        }
    };

    video.onplaying = () => {
        statusText.textContent =
            "Now playing: The General (1926).";
    };

    video.onwaiting = () => {
        statusText.textContent =
            "Buffering video... Please wait.";
    };

    video.onerror = () => {
        statusText.textContent =
            "The stream could not be loaded. Check your internet connection or open the original video source below.";
    };

    video.onended = () => {
        try {
            localStorage.removeItem(FILM.progressKey);
        } catch (error) {
            console.warn("Could not clear saved progress.", error);
        }

        statusText.textContent =
            "Movie finished. Thanks for watching on NEXPLAY!";
    };

    if (savedPosition > 10) {
        statusText.textContent =
            "Saved progress found. The movie will resume from your previous position once loaded.";
    }

    playerSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    video.play().catch(() => {
        statusText.textContent =
            "Ready to play. Press the Play button in the video controls.";
    });

    clearInterval(saveProgressTimer);

    saveProgressTimer = setInterval(saveProgress, 5000);
}

function closeMovie() {
    saveProgress();

    video.pause();
    video.removeAttribute("src");
    video.load();

    playerSection.hidden = true;

    clearInterval(saveProgressTimer);

    watchButton.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

watchButton.addEventListener("click", openMovie);
closeButton.addEventListener("click", closeMovie);

window.addEventListener("beforeunload", saveProgress);
