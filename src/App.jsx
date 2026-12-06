import {useState} from "react";

function Gorev({gorev, bittiDegistir, gorevSil }) {
  return(
    <li
        className={gorev.bitti ? "bitti" : ""}
        onClick ={() => bittiDegistir(gorev.id)}
        
    >
      <span>{gorev.metin}</span>
      <button
        onClick={(olay) => {
          olay.stopPropagation();
          gorevSil(gorev.id);

        }}
        >
          Sil
          </button>
          </li>
  );
}function App() {
    const [gorevler, setGorevler] = useState([
        { id: 1, metin: "Git çalış", bitti: true },
        { id: 2, metin: "README yaz", bitti: false },
        { id: 3, metin: "React öğren", bitti: false },
    ]);

    function bittiDegistir(id) {
        setGorevler(
            gorevler.map((g) => (g.id === id ? { ...g, bitti: !g.bitti } : g))
        );
    }

    function gorevSil(id) {
        setGorevler(gorevler.filter((g) => g.id !== id));
    }

    const kalan = gorevler.filter((g) => !g.bitti).length;

    return (
        <main>
            <h1>Yapılacaklar</h1>
            <ul>
                {gorevler.map((g) => (
                    <Gorev
                        key={g.id}
                        gorev={g}
                        bittiDegistir={bittiDegistir}
                        gorevSil={gorevSil}
                    />
                ))}
            </ul>
            <p>Kalan görev: {kalan}</p>
        </main>
    );
}

export default App;