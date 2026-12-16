import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";
import { db } from "./firebase";
import Gorev from "./components/Gorev.jsx";
import GorevFormu from "./components/GorevFormu.jsx";
import Filtre from "./components/filtre.jsx";

function App() {
  const [gorevler, setGorevler] = useState([]);
  const [filtre, setFiltre] = useState("hepsi");
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState("");

  useEffect(() => {
    const q = query(collection(db, "gorevler"), orderBy("olusturulma", "asc"));

    const aboneligiKapat = onSnapshot(
      q,
      (snapshot) => {
        const liste = snapshot.docs.map((belge) => ({
          id: belge.id,
          ...belge.data(),
        }));
        setGorevler(liste);
        setYukleniyor(false);
        setHata("");
      },
      () => {
        setHata("Görevler yüklenirken bir hata oluştu.");
        setYukleniyor(false);
      }
    );

    return () => aboneligiKapat();
  }, []);

  async function ekle(metin) {
    const temizMetin = metin.trim();
    if (!temizMetin) return;

    setHata("");
    try {
      await addDoc(collection(db, "gorevler"), {
        metin: temizMetin,
        bitti: false,
        olusturulma: serverTimestamp(),
      });
    } catch {
      setHata("Görev eklenemedi. Bağlantını kontrol edip tekrar dene.");
    }
  }

  async function toggle(id) {
    const hedefGorev = gorevler.find((g) => g.id === id);
    if (!hedefGorev) return;

    setHata("");
    try {
      await updateDoc(doc(db, "gorevler", id), {
        bitti: !hedefGorev.bitti,
      });
    } catch {
      setHata("Görev durumu güncellenemedi.");
    }
  }

  async function duzenle(id, yeniMetin) {
    const temizMetin = yeniMetin.trim();
    if (!temizMetin) return;

    setHata("");
    try {
      await updateDoc(doc(db, "gorevler", id), {
        metin: temizMetin,
      });
    } catch {
      setHata("Görev metni güncellenemedi.");
    }
  }

  async function sil(id) {
    setHata("");
    try {
      await deleteDoc(doc(db, "gorevler", id));
    } catch {
      setHata("Görev silinemedi.");
    }
  }

  async function tamamlananlariTemizle() {
    setHata("");
    try {
      const batch = writeBatch(db);
      gorevler
        .filter((g) => g.bitti)
        .forEach((g) => {
          batch.delete(doc(db, "gorevler", g.id));
        });
      await batch.commit();
    } catch {
      setHata("Tamamlanan görevler temizlenemedi.");
    }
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

      {hata && <p role="alert">{hata}</p>}

      {yukleniyor ? (
        <p>Görevler yükleniyor...</p>
      ) : (
        <>
          <ul>
            {gorunenGorevler.map((g) => (
              <Gorev
                key={g.id}
                gorev={g}
                onToggle={toggle}
                onDuzenle={duzenle}
                onSil={sil}
              />
            ))}
          </ul>
          {gorunenGorevler.length === 0 && (
            <p className="bos">Gösterilecek görev yok</p>
          )}
        </>
      )}

      <p>Kalan görev: {kalan}</p>
      {gorevler.some((g) => g.bitti) && (
        <button onClick={tamamlananlariTemizle}>Tamamlananları Temizle</button>
      )}
    </main>
  );
}

export default App;