import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import { gorevleriOku, gorevleriKaydet } from "./depo.js";
import Gorev from "./components/Gorev.jsx";
import GorevFormu from "./components/GorevFormu.jsx";
import Filtre from "./components/filtre.jsx";

function App() {
    const [gorevler, setGorevler] = useState(() => gorevleriOku());
    const [filtre, setFiltre] = useState("hepsi");

    useEffect(() => {
        gorevleriKaydet(gorevler);
    }, [gorevler]);

    function ekle(metin) {
        setGorevler([...gorevler, { id: nanoid(), metin: metin, bitti: false }]);
    }

    function toggle(id) {
        setGorevler(
            gorevler.map((g) => (g.id === id ? { ...g, bitti: !g.bitti } : g))
        );
    }

    function sil(id) {
        setGorevler(gorevler.filter((g) => g.id !== id));
    }

    function tamamlananlariTemizle() {
        setGorevler(gorevler.filter((g) => !g.bitti));
    }

    const kalan = gorevler.filter((g) => !g.bitti).length;

    const gorunenGorevler = gorevler.filter((g) => {
        if (filtre === "aktif") {
            return !g.bitti;
        }
        if (filtre === "tamamlanan") {
            return g.bitti;
        }
        return true;
    });

    useEffect(() => {
        document.title = `Kalan görev: ${kalan}`;
    }, [kalan]);

    return (
        <main>
            <h1>{import.meta.env.VITE_BASLIK || "Yapılacaklar"}</h1>
            <GorevFormu onEkle={ekle} />
            <Filtre secili={filtre} onDegis={setFiltre} />
            <ul>
                {gorunenGorevler.map((g) => (
                    <Gorev key={g.id} gorev={g} onToggle={toggle} onSil={sil} />
                ))}
            </ul>
            {gorunenGorevler.length === 0 && (
                <p className="bos">Gösterilecek görev yok</p>
            )}
            <p>Kalan görev: {kalan}</p>
            {gorevler.some((g) => g.bitti) && (
                <button onClick={tamamlananlariTemizle}>Tamamlananları Temizle</button>
            )}
        </main>
    );
}

export default App;