// Sayfadaki boş <p id="tarih"> öğesini bulup içine bugünün tarihini yazar
const bugun = new Date();
document.getElementById('tarih').textContent = bugun.toLocaleDateString('tr-TR', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
});

// Uygulama ana ekrandan mı, tarayıcıdan mı açıldı?
const anaEkrandan = navigator.standalone === true
  || window.matchMedia('(display-mode: standalone)').matches;
document.getElementById('durum').textContent = anaEkrandan
  ? 'Ana ekrandan açıldı.'
  : 'Tarayıcıda açık. Paylaş menüsünden "Ana Ekrana Ekle"yi seç.';

// Dosyaları cihazda saklayan yardımcı: internet yokken de açılmasını sağlar
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('cevrimdisi.js');
}
