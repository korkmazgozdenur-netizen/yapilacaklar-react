const ANAHTAR = "gorevler";

export function gorevleriOku() {
    const yazi = localStorage.getItem(ANAHTAR);

    if (yazi === null) {
        return [];
    }

    return JSON.parse(yazi);
}

export function gorevleriKaydet(gorevler) {
    localStorage.setItem(ANAHTAR, JSON.stringify(gorevler));
}