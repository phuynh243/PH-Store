
import { STORE_CONFIG } from './config.js';

export function syncStoreContact() {
    const config = STORE_CONFIG;

    const phones = [
        {
            number: config.hotline,
            display: config.hotlineDisplay
        },
        {
            number: config.hotline2,
            display: config.hotline2Display
        }
    ];

    function createPhoneLink(phone) {
        const link = document.createElement('a');
        link.href = `tel:${phone.number}`;
        link.textContent = phone.display;
        link.style.color = 'inherit';
        return link;
    }

    // Dong bo Hotline trong Header

    document.querySelectorAll('header span').forEach(span => {
        if (span.textContent.trim() === 'Liên hệ cửa hàng') {
            span.replaceChildren(
                createPhoneLink(phones[0])
            );
        }
    });

    // Dong bo Hotline trong Footer

    document.querySelectorAll('footer a').forEach(link => {
        if (link.textContent.trim() === 'Liên hệ cửa hàng') {
            link.replaceWith(
                createPhoneLink(phones[0]),
                document.createElement('br'),
                createPhoneLink(phones[1])
            );
        }
    });

    // Dong bo cac so dien thoai

    document.querySelectorAll('[data-phone]').forEach(link => {
        const phone = phones[Number(link.dataset.phone)];

        if (!phone) return;

        link.href = `tel:${phone.number}`;
        link.textContent = phone.display;
    });

    // Dong bo lien ket goi dien

    document.querySelectorAll('[data-phone-link]').forEach(link => {
        const phone = phones[Number(link.dataset.phoneLink)];

        if (phone) {
            link.href = `tel:${phone.number}`;
        }
    });

    // Dong bo Zalo

    document.querySelectorAll('[data-zalo], a[href^="https://zalo.me/"]')
        .forEach(link => {
            link.href = `https://zalo.me/${config.zalo}`;
        });

    // Dong bo SMS

    document.querySelectorAll('a[href^="sms:"]').forEach(link => {
        link.href = `sms:${config.hotline}`;
    });

    // Dong bo dia chi

    document.querySelectorAll('[data-address]').forEach(el => {
        el.textContent = config.address;
    });

    // Dong bo gio mo cua

    document.querySelectorAll('[data-hours]').forEach(el => {
        el.textContent = config.openingHours;
    });

    // Dong bo Google Maps

    document.querySelectorAll('[data-map]').forEach(link => {
        link.href = config.mapsUrl;
    });

    // Dong bo nut lien he noi

    document.querySelectorAll('.floating-button.whatsapp-float')
        .forEach(link => {
            link.href = config.contactUrl;
            link.style.setProperty(
                'background-color',
                '#d90020',
                'important'
            );

            link.setAttribute('aria-label', 'Liên hệ PH Store');
        });
}
