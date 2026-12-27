'use client';

declare global {
    interface Window {
        CookieScript?: { instance?: { show?: () => void } };
    }
}

/** Otvorí nastavenie cookies. Plávajúca ikonka CookieScriptu je skrytá v globals.css, toto je jej náhrada. */
export default function CookieSettingsButton() {
    return (
        <button type="button" className="btn btn-primary" onClick={() => window.CookieScript?.instance?.show?.()}>
            Zmeniť nastavenie cookies
        </button>
    );
}
