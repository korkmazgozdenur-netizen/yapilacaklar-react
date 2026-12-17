import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase.js";
import GirisFormu from "./GirisFormu.jsx";

function AuthKapisi({ children }) {
    const [kullanici, setKullanici] = useState(null);
    const [yukleniyor, setYukleniyor] = useState(true);

    useEffect(() => {
        const aboneligiBitir = onAuthStateChanged(auth, (k) => {
            setKullanici(k);
            setYukleniyor(false);
        });

        return aboneligiBitir;
    }, []);

    if (yukleniyor) {
        return <p>Yükleniyor...</p>;
    }

    if (!kullanici) {
        return <GirisFormu />;
    }

    return (
        <>
            <div className="ust-bar">
                <span>{kullanici.email}</span>
                <button onClick={() => signOut(auth)}>Çıkış</button>
            </div>
            {children}
        </>
    );
}

export default AuthKapisi; 