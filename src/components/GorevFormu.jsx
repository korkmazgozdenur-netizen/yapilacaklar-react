import { useState } from "react";

function GorevFormu({ onEkle }) {
    const [yazi, setYazi] = useState("");
    const [hata, setHata] = useState("");

    function gonder(olay) {
        olay.preventDefault();

        const metin = yazi.trim();

        if (metin === "") {
            setHata("Görev boş olamaz");
            return;
        }

        onEkle(metin);
        setYazi("");
        setHata("");
    }

    return (
        <>
            <form className="giris" onSubmit={gonder}>
                <input
                    value={yazi}
                    onChange={(olay) => setYazi(olay.target.value)}
                    placeholder="Yeni görev yaz"
                />
                <button type="submit">Ekle</button>
            </form>
            {hata && <p className="hata">{hata}</p>}
        </>
    );
}

export default GorevFormu;