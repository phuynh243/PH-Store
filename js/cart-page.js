// js/cart-page.js

import {
    getCart,
    removeItemFromCart,
    updateItemQuantity,
    getCartTotalPrice,
    clearCart,
    removeAllCartItems
} from './cart.js?v=8';
import { showConfirmModal } from './confirm-modal.js?v=8';
import { showNotification } from './notifications.js?v=8'; // Import notification function
const formatPrice = value => new Intl.NumberFormat('vi-VN', {style:'currency', currency:'VND'}).format(Number(value));
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const specs = item => [item.storage, item.color, item.battery != null && item.battery !== '' ? `Pin ${String(item.battery).replace(/%$/, '')}%` : '', item.condition].filter(Boolean).join(' · ') || item.category || '';
const safeImage = value => { try { const url = new URL(value, location.href); return ['http:', 'https:'].includes(url.protocol) ? url.href : './public/img/ph-demo-placeholder.svg'; } catch { return './public/img/ph-demo-placeholder.svg'; } };

// Get DOM elements for the cart page
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartTotalPriceSpan = document.getElementById('cartTotalPrice');
const emptyCartMessage = document.getElementById('emptyCartMessage');
const proceedToCheckoutBtn = document.getElementById('proceedToCheckoutBtn');
const cartSummaryAndActions = document.getElementById('cart-summary-and-actions');


const cartContainer = document.querySelector('#cartOverlay .floating-main-content ul');
/**
 * Renders the current state of the shopping cart on the cart.html page.
 */


/* TO DO: TO COMPLETE */
export function renderFloatingCart() {
    const cart = getCart(); // Get current cart items
    if (!cartContainer) return;
    cartContainer.innerHTML = ''; // Clear previous items

    cart.forEach(item => {
        const itemElement = document.createElement('li');
        itemElement.classList.add('cart-product-item');
        itemElement.setAttribute('data-product-id', item.id); // Set data-id for easy lookup

        //const itemTotal = formatPrice(item.price * item.quantity);
        const unitPrice = formatPrice(item.price);

        itemElement.innerHTML = `
            <div class="cart-product-image">
                <img src="${escapeHtml(safeImage(item.imageUrl))}" alt="${escapeHtml(item.name)}">
            </div>
            <div class="cart-product-info">
                <div class="cart-product-details">
                    <div>
                        <div class="cart-product-name">${escapeHtml(item.name)}</div>
                        <div class="cart-product-type">${escapeHtml(specs(item))}</div>
                    </div>
                    <div class="cart-product-price">${unitPrice}</div>
                </div>
                <div class="cart-product-settings">
                    <button class="cart-product-delete remove-item-btn" data-product-id="${escapeHtml(item.id)}">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M14 9.5C14 9.5 14.5 10.5 14.5 12.5C14.5 14.5 14 15.5 14 15.5M10 9.5C10 9.5 9.5 10.5 9.5 12.5C9.5 14.5 10 15.5 10 15.5M5.99999 6C5.99999 11.8587 4.63107 20 12 20C19.3689 20 18 11.8587 18 6M4 6H20M15 6V5C15 3.22496 13.3627 3 12 3C10.6373 3 9 3.22496 9 5V6" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                    </button>
                    <label class="cart-product-quantity">
                        <span>Số lượng</span>
                        <input type="number" value="${item.quantity}" min="1" data-product-id="${escapeHtml(item.id)}" class="quantity-input">
                    </label>
                </div>
            </div>
        `;
        cartContainer.appendChild(itemElement);
    });

    const emptyMessageContainer = document.querySelector('#cartOverlay .cart-empty-message');
    
    if (cartContainer.children.length < 1) {
        emptyMessageContainer?.classList.add('active');
    } else {
        emptyMessageContainer?.classList.remove('active');
    }

    // TO DO: Update total price display
    if (cartTotalPriceSpan) cartTotalPriceSpan.textContent = `${formatPrice(getCartTotalPrice())}`;

    attachCartItemListeners();
}

/* REMOVED */
export function renderCart() {
    const cart = getCart(); // Get current cart items
    if (!cartItemsContainer) return;
    cartItemsContainer.innerHTML = ''; // Clear previous items

    if (cart.length === 0) {
        // Show empty cart message and hide the summary/checkout button
        emptyCartMessage.style.display = 'block';
        cartItemsContainer.style.display = 'none';
        if (cartSummaryAndActions) cartSummaryAndActions.style.display = 'none';
        return;
    } 
    
    // Hide empty cart message and show cart content
    emptyCartMessage.style.display = 'none';
    cartItemsContainer.style.display = 'block';
    if (cartSummaryAndActions) cartSummaryAndActions.style.display = 'block';

    // Loop through cart items and create HTML for each
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.setAttribute('data-product-id', item.id); // Set data-id for easy lookup

        const itemTotal = formatPrice(item.price * item.quantity);
        const unitPrice = formatPrice(item.price);

        itemElement.innerHTML = `
            <img src="${escapeHtml(safeImage(item.imageUrl))}" alt="${escapeHtml(item.name)}" class="cart-item-image">
            <div class="cart-item-details">
                <h4>${escapeHtml(item.name)}</h4>
                <p>Đơn giá: ${unitPrice}</p>
                <p>Thành tiền: ${itemTotal}</p>
            </div>
            <div class="cart-item-quantity">
                <input type="number" value="${item.quantity}" min="1"
                        data-product-id="${escapeHtml(item.id)}" class="quantity-input">
            </div>
            <div class="cart-item-remove">
                <button class="remove-item-btn" data-product-id="${escapeHtml(item.id)}"><i class="fas fa-trash-alt"></i></button>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    // Update total price display
    if (cartTotalPriceSpan) cartTotalPriceSpan.textContent = `${formatPrice(getCartTotalPrice())}`;

    // Attach event listeners to the new quantity inputs and remove buttons
    attachCartItemListeners();
}

/**
 * Attaches event listeners to quantity inputs and remove buttons after cart is rendered.
 */

// TO DO: MAKE THIS EXACT VERSION FOR FLOATING CART
function attachCartItemListeners() {
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', (event) => {
            const productId = event.target.dataset.productId;
            const newQuantity = Number(event.target.value);
            if (Number.isSafeInteger(newQuantity) && newQuantity >= 1) {
                updateItemQuantity(productId, newQuantity);
            } else {
                event.target.value = getCart().find(item => item.id === productId)?.quantity || 1;
            }
        });
    });

    document.querySelectorAll('.remove-item-btn').forEach(button => {
        button.addEventListener('click', async (event) => {
            // Use currentTarget to ensure we get the button, even if user clicks the icon inside
            const productId = event.currentTarget.dataset.productId;
            
            removeItemFromCart(productId);
            showNotification('Đã xóa sản phẩm khỏi giỏ hàng.', 'success');
        });
    });
}

// --- Event Listeners for Page Load and Cart Updates ---

document.addEventListener('DOMContentLoaded', renderFloatingCart);

window.addEventListener('cartUpdated', () => {
    console.log("Cart updated event received. Re-rendering cart page.");
    renderFloatingCart();
});

// Liên hệ cửa hàng, không đặt hàng trực tuyến và không xóa giỏ.
if (proceedToCheckoutBtn) {
    proceedToCheckoutBtn.textContent = 'Liên hệ mua hàng →';
    proceedToCheckoutBtn.addEventListener('click', event => {
        event.preventDefault();
        if (!getCart().length) {
            showNotification('Giỏ hàng đang trống.', 'error');
            return;
        }
        window.location.href = './contact.html';
    });
}
