// PH Store navigation and carousel
function highlightActiveNav() {
    const page = path => path.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/$/, '') || '/';
    const current = page(location.pathname);
    document.querySelectorAll('.main-nav ul li a').forEach(link => {
        if (link.getAttribute('href') === '#' || ['adminLogoutButton','adminLogoutButtonMobile'].includes(link.id)) return;
        const target = page(new URL(link.href).pathname);
        link.classList.toggle('active', current === target || (current === '/product' && target === '/products'));
    });
}
function initSwiperCarousel() {
    new Swiper('.product-carousel', {
        slidesPerView: 1, spaceBetween: 20, loop: true,
        pagination: { el: '.featured-products .swiper-pagination', clickable: true },
        breakpoints: { 600: {slidesPerView: 2, spaceBetween: 20}, 900: {slidesPerView: 3, spaceBetween: 30}, 1200: {slidesPerView: 4, spaceBetween: 35} },
        autoplay: { delay: 5000, disableOnInteraction: false }
    });
}
function setupMobileNavigation() {
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.main-nav .nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => { navLinks.classList.toggle('active'); hamburger.classList.toggle('open'); });
        navLinks.querySelectorAll('li a').forEach(link => link.addEventListener('click', () => {
            if (link.id !== 'adminLogoutButtonMobile') { navLinks.classList.remove('active'); hamburger.classList.remove('open'); }
        }));
    }
}
export { highlightActiveNav, initSwiperCarousel, setupMobileNavigation };
