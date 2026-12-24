
import {
    highlightActiveNav,
    initSwiperCarousel,
    setupMobileNavigation
} from './ui.js?v=9';

import { getCartTotalQuantity } from './cart.js?v=8';
import { renderFloatingCart } from './cart-page.js?v=8';
import { attachSearchEventListeners } from './public-products.js?v=8';
import { syncStoreContact } from './contact-ph.js?v=10';

import './pwa.js?v=9';

function updateCartIconCount() {
    const count = document.querySelector('.main-nav .cart-count');

    if (count) {
        count.textContent = getCartTotalQuantity().toString();
    }
}

function setupOverlay(openId, closeId, overlayId, onOpen) {
    const open = document.getElementById(openId);
    const close = document.getElementById(closeId);
    const overlay = document.getElementById(overlayId);

    if (!open || !close || !overlay) return;

    const hide = () => {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    open.addEventListener('click', e => {
        e.preventDefault();
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        onOpen();
    });

    close.addEventListener('click', hide);

    overlay.addEventListener('click', e => {
        if (e.target === overlay) hide();
    });
}

document.addEventListener('DOMContentLoaded', () => {

    // Dong bo thong tin PH Store
    syncStoreContact();

    // Khoi tao giao dien
    setupMobileNavigation();
    highlightActiveNav();
    updateCartIconCount();

    // Gio hang
    setupOverlay(
        'openCartBtn',
        'closeCartBtn',
        'cartOverlay',
        renderFloatingCart
    );

    // Tim kiem
    setupOverlay(
        'openSearchBtn',
        'closeSearchBtn',
        'searchOverlay',
        () => {
            const input = document.getElementById('searchInput');

            if (!input) return;

            input.value = '';
            input.focus();

            const results = document.getElementById(
                'searchResultsContainer'
            );

            if (results) {
                results.innerHTML =
                    '<p class="search-initial-message">Nhập tên iPhone để tìm kiếm...</p>';
            }

            for (const id of [
                'noSearchResultsMessage',
                'searchErrorMessage'
            ]) {
                const el = document.getElementById(id);

                if (el) {
                    el.style.display = 'none';
                }
            }
        }
    );

    attachSearchEventListeners();
});

document.addEventListener(
    'carouselContentLoaded',
    initSwiperCarousel
);

window.addEventListener(
    'cartUpdated',
    updateCartIconCount
);
