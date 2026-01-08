const gamesData = {
    "stillspace": {
        id: "stillspace",
        title: "Still Space",
        logo: "images/Still Space/logo.png", // Assuming valid path from scans
        subtitle: "Cosmic Horror Twin-Stick Shooter",
        trailer: "https://www.youtube.com/embed/3LifeOG_l0U",
        screenshots: [
            "images/Still Space/screenshots/ss1.png",
            "images/Still Space/screenshots/ss2.png",
            "images/Still Space/screenshots/ss3.png",
            "images/Still Space/screenshots/ss5.png",
            "images/Still Space/screenshots/ss6.png"
        ],
        releaseDate: "Dec 30, 2025",
        genre: "Action / Roguelike",
        developer: "Sofa Interactive",
        steamLink: "https://store.steampowered.com/app/3786760/Still_Space/",
        tags: ["Action", "Roguelike", "Cosmic Horror", "Twin-Stick Shooter"],
        shortDescription: "Annihilate waves of aliens and rampant machines in a 2.5D twin-stick shooter where chaos, colors, and cosmic horror collide. Survive in psychedelic arenas and face the ultimate Lovecraftian nightmare.",
        reviews: [
            { text: "The sense of progression is genuinely satisfying, and for a 2D title, the atmosphere and overall feel are exceptionally well-crafted.", user: "celine" },
            { text: "Still Space is a fun little arena shooter that sucks you in fast. Smooth movement, punchy guns, and a cool spacey vibe.", user: "INVASION" },
            { text: "Stunning psychedelic, Lovecraftian aesthetic. The combat is fast—sometimes chaotic—and highly satisfying.", user: "ozenlercpamr" }
        ],
        longDescription: `
            <p><strong>Still Space</strong> is a high-octane 2.5D twin-stick shooter set in the deepest, darkest corners of a psychedelic cosmos. You are lost in the void, surrounded by anomalies, rampant machines, and eldritch horrors that defy comprehension.</p>
            <br>
            <h3>Key Features</h3>
            <ul>
                <li><strong>Psychedelic Visuals:</strong> A vibrant, chaotic art style that blends retro aesthetics with modern lighting.</li>
                <li><strong>Cosmic Horror:</strong> Face enemies inspired by Lovecraftian lore, from small critters to massive, screen-filling bosses.</li>
                <li><strong>Twin-Stick Action:</strong> Tight controls and responsive gameplay designed for high-skill maneuvering.</li>
                <li><strong>Endless Waves:</strong> How long can you survive against the ever-growing horde?</li>
            </ul>
        `
    },
    "tarambaba": {
        id: "tarambaba",
        title: "Taram Baba",
        logo: "images/Taram Baba/headerCap.png", // Fallback to header cap if logo specific isn't perfect
        subtitle: "Atmospheric Action Roguelike",
        trailer: "https://www.youtube.com/embed/fjjw59VplIE?si=09xdfCFPLXXpsKkA",
        screenshots: [
            "images/Taram Baba/screenshots/1.png",
            "images/Taram Baba/screenshots/2.png",
            "images/Taram Baba/screenshots/3.png",
            "images/Taram Baba/screenshots/4.png"
        ],
        releaseDate: "Early 2025",
        genre: "Adventure / Roguelike",
        developer: "Sofa Interactive",
        steamLink: "https://store.steampowered.com/app/3420790/Taram_Baba/",
        tags: ["Roguelike", "Action", "Dungeon Crawler", "Atmospheric"],
        shortDescription: "Pierce the darkness of deep dungeons with your light and crush everything in your path until you reach Taram Baba.",
        reviews: [
            { text: "Hits are solid and heavy, while the game remains fast paced. I also liked the 'nightmare' aspect... adding to the feeling of being trapped.", user: "Zalb" },
            { text: "Combat feels super snappy and satisfying... every hit has impact and movement is smooth and responsive.", user: "INVASION" },
            { text: "If you're looking for lightning-fast action, this game delivers. The boss fights really get your heart racing.", user: "ahmetbabagil817" }
        ],
        longDescription: `
            <p><strong>Taram Baba</strong> invites you to embark on a mythical adventure through ancient, forgotten lands. Armed with your wits and a mysterious light, you must navigate treacherous dungeons, solve environmental puzzles, and defeat the guardians of the dark.</p>
            <br>
            <h3>Key Features</h3>
            <ul>
                <li><strong>Poetic Combat:</strong> Engaging, rhythmic combat system that rewards timing and strategy.</li>
                <li><strong>Atmospheric World:</strong> Explore a beautifully crafted world filled with shadow and light.</li>
                <li><strong>Roguelike Elements:</strong> No two runs are the same. Adapt to shifting layouts and enemy placements.</li>
                <li><strong>Boss Battles:</strong> Epic encounters that will test your mastery of the game's mechanics.</li>
            </ul>
        `
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Only run if we are on the game details page
    const gameContainer = document.getElementById('gameDetailsContainer');
    if (!gameContainer) return;

    const urlParams = new URLSearchParams(window.location.search);
    const gameId = urlParams.get('id');
    const game = gamesData[gameId];

    if (!game) {
        gameContainer.innerHTML = '<h2 style="text-align:center; padding: 5rem;">Game not found.</h2>';
        return;
    }

    renderGamePage(game);
});

function renderGamePage(game) {
    // Gallery Logic
    const videoSrc = game.trailer.includes('?') ? game.trailer + '&autoplay=0&rel=0' : game.trailer + '?autoplay=0&rel=0';
    let mediaHtml = `
        <div class="media-stage">
            <iframe id="mainMedia" width="100%" height="100%" src="${videoSrc}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        <div class="media-thumbnails">
            <div class="thumb active" onclick="setMedia('video', '${game.trailer}')">
                <img src="images/play-icon-placeholder.png" alt="Trailer" style="background: #000; opacity: 0.8;"> 
                <!-- Note: Simple placeholder for trailer thumb -->
            </div>
            ${game.screenshots.map(src => `
                <div class="thumb" onclick="setMedia('image', '${src}')">
                    <img src="${src}" alt="Screenshot">
                </div>
            `).join('')}
        </div>
    `;

    // Tags
    const tagsHtml = game.tags.map(tag => `<span class="game-tag">${tag}</span>`).join('');

    // Update HTML
    document.getElementById('gameTitle').innerText = game.title;
    document.getElementById('mediaGallery').innerHTML = mediaHtml;
    document.getElementById('gameSubtitle').innerText = game.subtitle;
    document.getElementById('shortDesc').innerText = game.shortDescription;
    document.getElementById('releaseDate').innerText = game.releaseDate;
    document.getElementById('genre').innerText = game.genre;
    document.getElementById('developer').innerText = game.developer;
    document.getElementById('tagsContainer').innerHTML = tagsHtml;
    document.getElementById('steamBtn').href = game.steamLink;
    document.getElementById('longDesc').innerHTML = game.longDescription;

    // Logo image if intended to be shown
    // document.getElementById('gameLogo').src = game.logo; 

    // Reviews Logic
    const reviewsSection = document.getElementById('reviewsSection');
    const reviewsGrid = document.getElementById('reviewsGrid');

    if (game.reviews && game.reviews.length > 0) {
        reviewsSection.style.display = 'block';
        reviewsGrid.innerHTML = game.reviews.map(review => `
            <div class="review-card">
                <p class="review-text">"${review.text}"</p>
                <div class="review-footer">
                    <span class="review-user">${review.user}</span>
                    <span class="review-icon">👍</span>
                </div>
            </div>
        `).join('');
    } else {
        reviewsSection.style.display = 'none';
        reviewsGrid.innerHTML = '';
    }
}

// Global function for thumbnails
window.setMedia = function (type, src) {
    const stage = document.getElementById('mainMedia');
    if (type === 'video') {
        // Ensure src doesn't already have params before adding
        const videoSrc = src.includes('?') ? src + '&autoplay=1&rel=0' : src + '?autoplay=1&rel=0';
        stage.outerHTML = `<iframe id="mainMedia" width="100%" height="100%" src="${videoSrc}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    } else {
        stage.outerHTML = `<img id="mainMedia" src="${src}" class="fade-in" alt="Main View">`;
    }

    // Update active class on thumbnails (simple logic)
    const thumbs = document.querySelectorAll('.thumb');
    thumbs.forEach(t => t.classList.remove('active'));
    event.currentTarget.classList.add('active');
};
