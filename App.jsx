import { useState } from 'react';

const URUNLER = [
  { id: 1, baslik: "Keten Gömlek", kategori: "Giyim", fiyat: "899 TL", resim: "https://img-network.mncdn.com/productimages/8683798923915_1.jpg?v=2" },
  { id: 2, baslik: "Omuz Çantası", kategori: "Aksesuar", fiyat: "1.250 TL", resim: "https://cdn.dsmcdn.com/ty1592/prod/QC/20241021/14/ac970a39-dbf1-3739-84dc-f14b3b510e86/1_org_zoom.jpg" },
  { id: 3, baslik: "Çiçekli Elbise", kategori: "Giyim", fiyat: "1.499 TL", resim: "https://cdn.dsmcdn.com/ty1707/prod/QC_PREP/20250708/16/6bd7c1f0-1b91-3e46-ac1f-d2e0b4bc5333/1_org_zoom.jpg" },
  { id: 4, baslik: "Halka Küpe", kategori: "Taki", fiyat: "350 TL", resim: "https://img-altinbasstore.mncdn.com/resim/urun/KPAG1467-25393.JPG" },
  { id: 5, baslik: "Mavi Jean", kategori: "Giyim", fiyat: "950 TL", resim: "https://sky-static.mavi.com/mnresize/820/1162/101225-80680_image_1.jpg" },
  { id: 6, baslik: "İnci Kolye", kategori: "Taki", fiyat: "599 TL", resim: "https://productimages.hepsiburada.net/s/107/424-600/110000050606213.jpg" }
];

function App() {
  const [arama, setArama] = useState("");
  const [kategori, setKategori] = useState("Hepsi");

  const filtrelenmisUrunler = URUNLER.filter((urun) => {
    const kategoriUygundur = kategori === "Hepsi" || urun.kategori === kategori;
    const isimUygundur = urun.baslik.toLowerCase().includes(arama.toLowerCase());
    return kategoriUygundur && isimUygundur;
  });

  return (
    <div>
      <nav className="navbar">
        <div className="logo">MAĞAZA</div>
        <input 
          type="text" 
          className="arama-kutusu" 
          placeholder="Ürün ara..."
          value={arama}
          onChange={(e) => setArama(e.target.value)}
        />
      </nav>

      <div className="kategori-alani">
        <button className={`kategori-btn ${kategori === 'Hepsi' ? 'aktif' : ''}`} onClick={() => setKategori('Hepsi')}>Hepsi</button>
        <button className={`kategori-btn ${kategori === 'Giyim' ? 'aktif' : ''}`} onClick={() => setKategori('Giyim')}>Giyim</button>
        <button className={`kategori-btn ${kategori === 'Aksesuar' ? 'aktif' : ''}`} onClick={() => setKategori('Aksesuar')}>Aksesuar</button>
        <button className={`kategori-btn ${kategori === 'Taki' ? 'aktif' : ''}`} onClick={() => setKategori('Taki')}>Takı</button>
      </div>

      <div className="urunler-grid">
        {filtrelenmisUrunler.map((urun) => (
          <div key={urun.id} className="urun-kart">
            <img src={urun.resim} alt={urun.baslik} />
            <h3>{urun.baslik}</h3>
            <p>{urun.fiyat}</p>
          </div>
        ))}
      </div>

      {filtrelenmisUrunler.length === 0 && (
        <p style={{ marginTop: '30px', color: '#666', textAlign: 'center' }}>Ürün bulunamadı.</p>
      )}
    </div>
  );
}

export default App;