
"use strict";

/* ==========================================
   NEXPLAY — MAIN APPLICATION
   ========================================== */

const CONFIG = {
    storageKey: "nexplay_watchlist_v1",
    loadingDuration: 2200
};

/* ==========================================
   SAMPLE CONTENT
   ========================================== */

const movies = [
    {
        id: 1,
        title: "Interstellar",
        year: 2014,
        type: "Movie",
        genre: "Sci-Fi",
        rating: "8.7",
        description: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        id: 2,
        title: "Dune: Part Two",
        year: 2024,
        type: "Movie",
        genre: "Adventure",
        rating: "8.5",
        description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against those who destroyed his family.",
        poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"
    },
    {
        id: 3,
        title: "Spider-Man: Across the Spider-Verse",
        year: 2023,
        type: "Movie",
        genre: "Animation",
        rating: "8.6",
        description: "Miles Morales travels across the multiverse and encounters a team of Spider-People.",
        poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg"
    },
    {
        id: 4,
        title: "Oppenheimer",
        year: 2023,
        type: "Movie",
        genre: "Drama",
        rating: "8.3",
        description: "The story of J. Robert Oppenheimer and the development of the atomic bomb.",
        poster: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg"
    },
    {
        id: 5,
        title: "Inside Out 2",
        year: 2024,
        type: "Movie",
        genre: "Animation",
        rating: "7.6",
        description: "Riley enters her teenage years as new emotions arrive at headquarters.",
        poster: "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzBUi2iH4n.jpg"
    },
    {
        id: 6,
        title: "The Dark Knight",
        year: 2008,
        type: "Movie",
        genre: "Action",
        rating: "9.0",
        description: "Batman faces the Joker, a criminal mastermind who brings chaos to Gotham City.",
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
        id: 7,
        title: "Avatar: The Way of Water",
        year: 2022,
        type: "Movie",
        genre: "Adventure",
        rating: "7.5",
        description: "Jake Sully and his family explore the oceans of Pandora.",
        poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg"
    },
    {
        id: 8,
        title: "Top Gun: Maverick",
        year: 2022,
        type: "Movie",
        genre: "Action",
        rating: "8.2",
        description: "Maverick returns to train a new generation of elite fighter pilots.",
        poster: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg"
    }
];

const series = [
    {
        id: 101,
        title: "Stranger Things",
        year: 2016,
        type: "Series",
        genre: "Sci-Fi",
        rating: "8.6",
        description: "A group of young friends discovers mysterious supernatural forces in their hometown.",
        poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg"
    },
    {
        id: 102,
        title: "Wednesday",
        year: 2022,
        type: "Series",
        genre: "Mystery",
        rating: "8.0",
        description: "Wednesday Addams investigates strange mysteries at Nevermore Academy.",
        poster: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg"
    },
    {
        id: 103,
        title: "Loki",
        year: 2021,
        type: "Series",
        genre: "Fantasy",
        rating: "8.2",
        description: "The God of Mischief becomes involved with the mysterious Time Variance Authority.",
        poster: "https://image.tmdb.org/t/p/w500/voHU3mOGk3W4p8W6bW1kV8v8y2j.jpg"
    },
    {
        id: 104,
        title: "The Mandalorian",
        year: 2019,
        type: "Series",
        genre: "Sci-Fi",
        rating: "8.6",
        description: "A lone bounty hunter journeys through the Star Wars galaxy.",
        poster: "https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg"
    },
    {
        id: 105,
        title: "Breaking Bad",
        year: 2008,
        type: "Series",
        genre: "Drama",
        rating: "9.5",
        description: "A chemistry teacher turns to producing illegal substances after a life-changing diagnosis.",
        poster: "https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg"
    }
];

const allContent = [...movies, ...series];

/* ==========================================
   STORAGE
   ========================================== */

function getWatchlist() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(CONFIG.storageKey)
        );

        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        console.warn("Watchlist could not be loaded:", error);
        return [];
    }
}

function saveWatchlist(list) {
    try {
        localStorage.setItem(
            CONFIG.storageKey,
            JSON.stringify(list)
        );
        return true;
    } catch (error) {
        alert("Unable to save your watchlist in this browser.");
        return false;
    }
}

let watchlist = getWatchlist();

/* ==========================================
   LOADING SCREEN
   ========================================== */

function startLoadingScreen() {
    const screen = document.getElementById("loading-screen");
    const progress = document.getElementById("loader-progress");
    const percentage = document.getElementById("loader-percentage");
    const message = document.getElementById("loader-message");
    const app = document.getElementById("app");

    if (!screen || !progress || !percentage || !app) {
        app?.classList.remove("hidden");
        return;
    }

    const messages = [
        "INITIALIZING NEXPLAY...",
        "PREPARING ENTERTAINMENT...",
        "LOADING MOVIE DATABASE...",
        "PREPARING YOUR EXPERIENCE...",
        "WELCOME TO NEXPLAY!"
    ];

    const start = Date.now();

    function updateLoading() {
        const elapsed = Date.now() - start;

        const value = Math.min(
            100,
            Math.round((elapsed / CONFIG.loadingDuration) * 100)
        );

        progress.style.width = value + "%";
        percentage.textContent = value + "%";

        const messageIndex = Math.min(
            messages.length - 1,
            Math.floor(value / 25)
        );

        if (message) {
            message.textContent = messages[messageIndex];
        }

        if (value < 100) {
            requestAnimationFrame(updateLoading);
        } else {
            setTimeout(() => {
                app.classList.remove("hidden");
                screen.classList.add("fade-out");

                setTimeout(() => {
                    screen.remove();
                }, 850);
            }, 250);
        }
    }

    requestAnimationFrame(updateLoading);
}

/* ==========================================
   MOVIE CARDS
   ========================================== */

function createMovieCard(item) {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.dataset.id = item.id;

    const poster = document.createElement("img");
    poster.className = "movie-poster";
    poster.src = item.poster;
    poster.alt = item.title + " poster";
    poster.loading = "lazy";

    poster.onerror = () => {
        poster.onerror = null;
        poster.src = "https://placehold.co/500x750/0b1425/39c5ff?text=NEXPLAY";
    };

    const info = document.createElement("div");
    info.className = "movie-info";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent =
        `${item.year} • ${item.genre} • ★ ${item.rating}`;

    info.append(title, description);
    card.append(poster, info);

    card.addEventListener("click", () => {
        openDetails(item.id);
    });

    return card;
}

function renderGrid(elementId, items) {
    const grid = document.getElementById(elementId);

    if (!grid) return;

    grid.replaceChildren();

    if (items.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-message";
        empty.textContent = "No titles found here yet.";
        grid.appendChild(empty);
        return;
    }

    items.forEach(item => {
        grid.appendChild(createMovieCard(item));
    });
}

/* ==========================================
   RENDER CONTENT
   ========================================== */

function renderContent() {
    renderGrid("trending-grid", allContent.slice(0, 5));
    renderGrid("movies-grid", movies);
    renderGrid("series-grid", series);

    renderWatchlist();
}

function renderWatchlist() {
    const savedItems = watchlist
        .map(id => allContent.find(item => item.id === id))
        .filter(Boolean);

    renderGrid("watchlist-grid", savedItems);
}

/* ==========================================
   DETAILS MODAL
   ========================================== */

function openDetails(id) {
    const item = allContent.find(
        content => content.id === Number(id)
    );

    if (!item) return;

    const modal = document.getElementById("details-modal");
    const body = document.getElementById("modal-body");

    if (!modal || !body) return;

    body.replaceChildren();

    const image = document.createElement("img");
    image.src = item.poster;
    image.alt = item.title;
    image.style.cssText = `
        width: 150px;
        max-width: 40%;
        aspect-ratio: 2/3;
        object-fit: cover;
        border-radius: 12px;
        margin-bottom: 20px;
    `;

    image.onerror = () => {
        image.onerror = null;
        image.src = "https://placehold.co/500x750/0b1425/39c5ff?text=NEXPLAY";
    };

    const title = document.createElement("h2");
    title.textContent = item.title;

    const metadata = document.createElement("p");
    metadata.textContent =
        `${item.type} • ${item.year} • ${item.genre} • ★ ${item.rating}`;

    metadata.style.marginBottom = "16px";

    const description = document.createElement("p");
    description.textContent = item.description;

    description.style.marginBottom = "22px";

    const button = document.createElement("button");
    button.className = "primary-button";

    function updateButton() {
        const saved = watchlist.includes(item.id);
        button.textContent = saved
            ? "✓ REMOVE FROM MY LIST"
            : "+ ADD TO MY LIST";
    }

    updateButton();

    button.addEventListener("click", () => {
        if (watchlist.includes(item.id)) {
            watchlist = watchlist.filter(
                savedId => savedId !== item.id
            );
        } else {
            watchlist.push(item.id);
        }

        if (saveWatchlist(watchlist)) {
            renderWatchlist();
            updateButton();
        }
    });

    body.append(image, title, metadata, description, button);

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeDetails() {
    const modal = document.getElementById("details-modal");

    modal?.classList.add("hidden");
    document.body.style.overflow = "";
}

/* ==========================================
   NAVIGATION
   ========================================== */

function navigateTo(page) {
    const sections = {
        home: [
            "trending-section",
            "movies-section",
            "series-section"
        ],
        movies: ["movies-section"],
        series: ["series-section"],
        watchlist: ["watchlist-section"]
    };

    const visibleSections = sections[page];

    if (!visibleSections) return;

    const allSections = [
        "trending-section",
        "movies-section",
        "series-section",
        "watchlist-section"
    ];

    allSections.forEach(id => {
        const section = document.getElementById(id);
        if (!section) return;

        section.classList.toggle(
            "hidden",
            !visibleSections.includes(id)
        );
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === page
        );
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* ==========================================
   SEARCH
   ========================================== */

function toggleSearch() {
    const panel = document.getElementById("search-panel");
    const input = document.getElementById("search-input");

    panel?.classList.toggle("hidden");

    if (!panel?.classList.contains("hidden")) {
        input?.focus();
    } else if (input) {
        input.value = "";
        renderContent();
    }
}

function searchContent(query) {
    const term = query.trim().toLowerCase();

    if (!term) {
        renderContent();
        return;
    }

    const results = allContent.filter(item => {
        return (
            item.title.toLowerCase().includes(term) ||
            item.genre.toLowerCase().includes(term) ||
            String(item.year).includes(term)
        );
    });

    const trending = document.getElementById("trending-section");
    const moviesSection = document.getElementById("movies-section");
    const seriesSection = document.getElementById("series-section");
    const watchlistSection = document.getElementById("watchlist-section");

    trending?.classList.remove("hidden");
    moviesSection?.classList.add("hidden");
    seriesSection?.classList.add("hidden");
    watchlistSection?.classList.add("hidden");

    const heading = trending?.querySelector("h2");

    if (heading) {
        heading.textContent = "Search Results";
    }

    renderGrid("trending-grid", results);
}

/* ==========================================
   EVENT LISTENERS
   ========================================== */

function setupEvents() {
    document.querySelectorAll("[data-page]").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            const page = link.dataset.page;
            if (page) navigateTo(page);
        });
    });

    document.getElementById("search-button")
        ?.addEventListener("click", toggleSearch);

    document.getElementById("search-input")
        ?.addEventListener("input", event => {
            const heading = document.querySelector("#trending-section h2");

            if (heading && !event.target.value.trim()) {
                heading.textContent = "Trending Now ↗";
            }

            searchContent(event.target.value);
        });

    document.getElementById("explore-button")
        ?.addEventListener("click", () => {
            navigateTo("movies");
            document.getElementById("movies-section")
                ?.scrollIntoView({ behavior: "smooth" });
        });

    document.getElementById("watchlist-hero")
        ?.addEventListener("click", () => {
            navigateTo("watchlist");
        });

    document.getElementById("close-modal")
        ?.addEventListener("click", closeDetails);

    document.getElementById("details-modal")
        ?.addEventListener("click", event => {
            if (event.target.id === "details-modal") {
                closeDetails();
            }
        });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeDetails();
        }
    });

    document.getElementById("profile-button")
        ?.addEventListener("click", () => {
            alert("NEXPLAY profiles are coming in a future update!");
        });
}

/* ==========================================
   INITIALIZE
   ========================================== */

function initializeNexplay() {
    renderContent();
    setupEvents();
    startLoadingScreen();

    console.log("NEXPLAY initialized successfully.");
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeNexplay,
        { once: true }
    );
} else {
    initializeNexplay();
}


if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(() => console.log("NEXPLAY: Service Worker activated"))
      .catch((error) => console.error("NEXPLAY: Service Worker failed", error));
  });
}
