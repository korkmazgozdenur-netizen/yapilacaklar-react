function Gorev({ gorev, onToggle, onSil }) {
    return (
        <li
            className={gorev.bitti ? "bitti" : ""}
            onClick={() => onToggle(gorev.id)}
        >
            <span>{gorev.metin}</span>
            <button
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