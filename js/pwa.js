// PH Store: disable automatic installation promotion during development.
window.addEventListener('beforeinstallprompt', event => event.preventDefault());
document.getElementById('nolmart-pwa-banner')?.remove();
// Existing service workers are not registered again here.
