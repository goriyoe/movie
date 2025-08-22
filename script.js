document.addEventListener('DOMContentLoaded', () => {
    const carouselItems = document.querySelectorAll('.carousel-item');
    const carouselContainer = document.querySelector('.carousel-container');
    const slideLeftButton = document.getElementById('slide-left');
    const slideRightButton = document.getElementById('slide-right');
    
    // カルーセルアイテムのクリックイベント
    carouselItems.forEach(item => {
        item.addEventListener('click', () => {
            const currentActive = document.querySelector('.carousel-item.active');
            if (currentActive) {
                currentActive.classList.remove('active');
            }
            item.classList.add('active');
        });
    });

    // スライドボタンのクリックイベント
    slideLeftButton.addEventListener('click', () => {
        const itemWidth = carouselItems[0].offsetWidth + 15; // アイテムの幅 + gap
        carouselContainer.scrollBy({ left: -itemWidth, behavior: 'smooth' });
    });

    slideRightButton.addEventListener('click', () => {
        const itemWidth = carouselItems[0].offsetWidth + 15; // アイテムの幅 + gap
        carouselContainer.scrollBy({ left: itemWidth, behavior: 'smooth' });
    });

    // ナビゲーションバーのクリックイベント
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const currentActiveNav = document.querySelector('.nav-item.active');
            if (currentActiveNav) {
                currentActiveNav.classList.remove('active');
            }
            item.classList.add('active');
        });
    });
});