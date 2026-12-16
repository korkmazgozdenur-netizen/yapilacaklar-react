import { useState } from "react";

function Gorev({ gorev, onToggle, onDuzenle, onSil }) {
    const [duzenleniyor, setDuzenleniyor] = useState(false);
    const [taslakMetin, setTaslakMetin] = useState(gorev.metin);

    function duzenlemeyiBaslat(olay) {
        olay.stopPropagation();
        setTaslakMetin(gorev.metin);
        setDuzenleniyor(true);
    }

    function kaydet() {
        const temizMetin = taslakMetin.trim();
        if (!temizMetin) return;

        if (temizMetin !== gorev.metin) {
            onDuzenle(gorev.id, temizMetin);
        }
        setDuzenleniyor(false);
    }

    function iptalEt() {
        setTaslakMetin(gorev.metin);
        setDuzenleniyor(false);
    }

    function tusBasildi(olay) {
        if (olay.key === "Enter") {
            olay.preventDefault();
            kaydet();
        } else if (olay.key === "Escape") {
            olay.preventDefault();
            iptalEt();
        }
    }

    if (duzenleniyor) {
        return (
            <li
                className={gorev.bitti ? "bitti" : ""}
                onClick={(olay) => olay.stopPropagation()}
            >
                <input
                    type="text"
                    value={taslakMetin}
                    onChange={(olay) => setTaslakMetin(olay.target.value)}
                    onKeyDown={tusBasildi}
                    autoFocus
                />
                <button type="button" onClick={kaydet}>
                    Kaydet
                </button>
                <button type="button" onClick={iptalEt}>
                    İptal
                </button>
            </li>
        );
    }

    return (
        <li
            className={gorev.bitti ? "bitti" : ""}
            onClick={() => onToggle(gorev.id)}
        >
            <span>{gorev.metin}</span>
            <button type="button" onClick={duzenlemeyiBaslat}>
                Düzenle
            </button>
            <button
                type="button"
                onClick={(olay) => {
                    olay.stopPropagation();
                    onSil(gorev.id);
                }}
            >
                Sil
            </button>
        </li>
    );
}

export default Gorev;