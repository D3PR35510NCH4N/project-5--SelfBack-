document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".card-list");
    const cards = Array.from(document.querySelectorAll(".card-item"));
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    const dotsContainer = document.querySelector(".carousel-dots");

    if (!track || cards.length === 0) return;

    let currentIndex = 0;

    function getCardsPerView() {
        return window.innerWidth <= 500 ? 1 : 2;
    }

    function getMaxIndex() {
        return Math.max(0, cards.length - getCardsPerView());
    }

    function pauseOffscreenVideos() {
        const cardsPerView = getCardsPerView();
        const startVisible = currentIndex;
        const endVisible = currentIndex + cardsPerView - 1;

        cards.forEach((card, index) => {
            const isVisible = index >= startVisible && index <= endVisible;
            if (!isVisible) {
                const videos = card.querySelectorAll("video");
                videos.forEach((video) => {
                    if (!video.paused) {
                        video.pause();
                    }
                });
            }
        });
    }

    function buildDots() {
        dotsContainer.innerHTML = "";
        const totalSteps = getMaxIndex() + 1;

        for (let i = 0; i < totalSteps; i++) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "carousel-dot";
            dot.setAttribute("aria-label", `Gå til side ${i + 1}`);
            dot.addEventListener("click", () => {
                currentIndex = i;
                updateCarousel();
            });
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        const dots = Array.from(dotsContainer.querySelectorAll(".carousel-dot"));
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentIndex);
            dot.setAttribute("aria-selected", index === currentIndex ? "true" : "false");
        });
    }

    function updateCarousel() {
        const maxIndex = getMaxIndex();
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        } else if (currentIndex < 0) {
            currentIndex = 0;
        }

        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
        const offset = currentIndex * (cardWidth + gap);

        track.style.transform = `translateX(-${offset}px)`;

        pauseOffscreenVideos();
        updateDots();
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            const maxIndex = getMaxIndex();
            currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
            updateCarousel();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            const maxIndex = getMaxIndex();
            currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
            updateCarousel();
        });
    }

    window.addEventListener("resize", () => {
        buildDots();
        updateCarousel();
    });

    buildDots();
    updateCarousel();
});