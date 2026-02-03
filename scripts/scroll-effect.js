function initScrollEffect() {
    if (window.innerWidth > 768) return;

    const cards = document.querySelectorAll('.scroll-card');

    function checkCardsInView() {
        const windowHeight = window.innerHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const viewportCenter = scrollTop + (windowHeight / 2);

        cards.forEach((card, index) => {
            const cardRect = card.getBoundingClientRect();
            const cardTop = cardRect.top + scrollTop;
            const cardBottom = cardTop + cardRect.height;
            const cardCenter = cardTop + (cardRect.height / 2);

            const distanceFromCenter = Math.abs(viewportCenter - cardCenter);
            const maxDistance = windowHeight / 2;

            if (distanceFromCenter < maxDistance) {
                card.classList.add('card-visible');
                card.classList.remove('card-hide');
            } else {
                card.classList.remove('card-visible');
                card.classList.add('card-hide');
            }
        });
    }

    checkCardsInView();

    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(() => {
            checkCardsInView();
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768) {
            checkCardsInView();
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollEffect);
} else {
    initScrollEffect();
}