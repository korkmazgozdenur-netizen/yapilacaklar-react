import { nanoid } from "nanoid";
import { useState, useEffect } from "react";
import { gorevleriOku, gorevleriKaydet } from "./depo.js";
import Gorev from "./components/Gorev.jsx";
import GorevFormu from "./components/GorevFormu.jsx";

function App() {
    const [gorevler, setGorevler] = useState(() => gorevleriOku());

    useEffect(() => {
        gorevleriKaydet(gorevler);
    }, [gorevler]);

    function ekle(metin) {
        setGorevler([...gorevler, { id: nanoid (), metin: metin, bitti: false }]);
    }

    function toggle(id) {
        setGorevler(
            gorevler.map((g) => (g.id === id ? { ...g, bitti: !g.bitti } : g))
        );
    }

    function sil(id) {
        setGorevler(gorevler.filter((g) => g.id !== id));
    }

    const kalan = gorevler.filter((g) => !g.bitti).length;
    useEffect(() => {
        document.title = `Kalan görev: ${kalan}`;
    }, [kalan]);

    return (
        <main>
            <h1>{import.meta.env.VITE_BASLIK}</h1>
            <GorevFormu onEkle={ekle} />
            <ul>
                {gorevler.map((g) => (
                    <Gorev key={g.id} gorev={g} onToggle={toggle} onSil={sil} />
                ))}
            </ul>
            <p>Kalan görev: {kalan}</p>
        </main>
    );
}

export default App;