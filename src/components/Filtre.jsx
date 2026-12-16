const SECENEKLER = [
    { deger: "hepsi", etiket: "Hepsi" },
    { deger: "aktif", etiket: "Aktif" },
    { deger: "tamamlanan", etiket: "Tamamlanan" },
];

function Filtre({ secili, onDegis }) {
    return (
        <div className="filtre">
            {SECENEKLER.map((s) => (
                <button
                    key={s.deger}
                    className={secili === s.deger ? "secili" : ""}
                    onClick={() => onDegis(s.deger)}
                >
                    {s.etiket}
                </button>
            ))}
        </div>
    );
}

export default Filtre;