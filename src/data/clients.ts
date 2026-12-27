// Klienti zverejnení na stránke Referencie. Jediný zdroj pre /referencie-2 aj pre blok na stránkach služieb.
export type Client = { name: string; note?: string; services: string[]; countries: string[] };

export const CLIENTS: Client[] = [
    { name: 'Bubulákovo', services: ['Google Ads'], countries: ['SK', 'CZ', 'HU', 'DE', 'HR', 'SI', 'PL', 'AT', 'RO', 'IT', 'FR', 'BE'] },
    { name: 'Murat', services: ['Google Ads', 'Meta Ads', 'SEO', 'Heureka'], countries: ['SK'] },
    { name: 'Bežeckepotreby.sk', services: ['Google Ads', 'Meta Ads', 'SEO', 'Heureka'], countries: ['SK', 'CZ', 'HU'] },
    { name: 'Športrysy', services: ['SEO', 'Google Ads'], countries: ['SK'] },
    { name: 'Ecoprodukt', note: 'v zahraničí Edimo', services: ['Google Ads', 'Meta Ads', 'Heureka', 'Zboží'], countries: ['SK', 'CZ', 'HU', 'RO', 'AT'] },
    { name: 'Ecovacs', services: ['Google Ads', 'Meta Ads', 'SEO'], countries: ['SK', 'CZ'] },
    { name: 'Stadlerform', services: ['Google Ads', 'Meta Ads', 'SEO'], countries: ['SK', 'CZ'] },
    { name: 'Fabulo', services: ['Google Ads', 'Meta Ads', 'Heureka', 'Sklik'], countries: ['SK', 'CZ', 'RO', 'HU'] },
];
