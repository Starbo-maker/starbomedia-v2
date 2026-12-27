'use client';

declare global {
    interface Window {
        CookieScript?: { instance?: { show?: () => void } };
    }
}

// Lišta sa načítava cez GTM. Ak človek klikne skôr, počkáme na ňu (najviac 10 s).
function openCookieSettings(attempt = 0) {
    const instance = window.CookieScript?.instance;
    if (instance?.show) instance.show();
    else if (attempt < 50) setTimeout(() => openCookieSettings(attempt + 1), 200);
}

/** Otvorí nastavenie cookies. Plávajúca ikonka CookieScriptu je skrytá v globals.css, toto je jej náhrada. */
export default function CookieSettingsButton() {
    return (
        <button type="button" className="btn btn-primary" onClick={() => openCookieSettings()}>
            Zmeniť nastavenie cookies
        </button>
    );
}
