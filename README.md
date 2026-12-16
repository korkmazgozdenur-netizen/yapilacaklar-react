# Yapılacaklar Uygulaması (React + Cloud Firestore)

React ve Vite ile geliştirilmiş, verilerini **Firebase Cloud Firestore** (`gorevler` koleksiyonu) üzerinde gerçek zamanlı senkronize eden yapılacaklar uygulaması.

## Özellikler

- **Gerçek Zamanlı Senkronizasyon:** `onSnapshot` ile Firestore değişikliklerini anlık dinleme
- **Tam CRUD İşlemleri:** Yeni görev ekleme, tamamlandı/aktif durumunu değiştirme, görev metnini düzenleme (`Enter` / `Escape` desteği ile), tekil silme ve tamamlananları toplu temizleme (`writeBatch`)
- **Filtreleme ve Sayaç:** *Hepsi*, *Aktif* ve *Tamamlanan* filtreleri, kalan görev sayacı ve dinamik sayfa başlığı (`document.title`)
- **Yükleme ve Hata Yönetimi:** İlk veri yüklenirken yüklenme durumu ve olası Firestore hatalarında kullanıcı uyarıları

## Kurulum ve Çalıştırma

1. Bağımlılıkları yükle:
   ```bash
   npm install