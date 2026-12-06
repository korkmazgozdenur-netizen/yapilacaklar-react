import {useState }from "react";

function App() {
  const [sayi, setSayi] =useState(0);

  return (
    <main>
      <h1>Sayı: {sayi}</h1>
      <button onClick={() => setSayi(sayi + 1)}>Artır</button>
    </main>
  );
}
export default App;