import { useState } from "react";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase.js";

function hataMesaji(kod) {
    switch (kod) {
        case "auth/invalid-email":
            return "E-posta adresi geçersiz";
        case "auth/email-already-in-use":
            return "Bu e-posta ile zaten bir hesap var";
        case "auth/weak-password":
            return "Şifre en az 6 karakter olmalı";
        case "auth/invalid-credential":
        case "auth/user-not-found":
        case "auth/wrong-password":
            return "E-posta ya da şifre hatalı";
        case "auth/too-many-requests":
            return "Çok fazla deneme yapıldı, biraz bekle";
        default:
            return "Bir hata oluştu, tekrar dene";
    }
}

function GirisFormu() {
    const [eposta, setEposta] = useState("");
    const [sifre, setSifre] = useState("");
    const [kayitModu, setKayitModu] = useState(false);
    const [hata, setHata] = useState("");
    const [bekliyor, setBekliyor] = useState(false);

    async function gonder(olay) {
        olay.preventDefault();
        setHata("");
        setBekliyor(true);

        try {
            if (kayitModu) {
                await createUserWithEmailAndPassword(auth, eposta, sifre);
            } else {
                await signInWithEmailAndPassword(auth, eposta, sifre);
            }
        } catch (e) {
            console.log("Auth hata kodu:", e.code);
            setHata(hataMesaji(e.code));
        } finally {
            setBekliyor(false);
        }
    }

    return (
        <main>
            <h1>{kayitModu ? "Kayıt ol" : "Giriş yap"}</h1>

            <form className="giris-formu" onSubmit={gonder}>
                <input
                    type="email"
                    value={eposta}
                    onChange={(olay) => setEposta(olay.target.value)}
                    placeholder="E-posta"
                    required
                />
                <input
                    type="password"
                    value={sifre}
                    onChange={(olay) => setSifre(olay.target.value)}
                    placeholder="Şifre"
                    required
                />
                <button type="submit" disabled={bekliyor}>
                    {bekliyor ? "Bekleniyor..." : kayitModu ? "Kayıt ol" : "Giriş yap"}
                </button>
            </form>

            {hata && <p className="hata">{hata}</p>}

            <p>
                {kayitModu ? "Hesabın var mı?" : "Hesabın yok mu?"}{" "}
                <button
                    type="button"
                    className="link-btn"
                    onClick={() => setKayitModu(!kayitModu)}
                >
                    {kayitModu ? "Giriş yap" : "Kayıt ol"}
                </button>
            </p>
        </main>
    );
}

export default GirisFormu;