# 🎮 NUR KAŞİFLERİ v2.0

Modern, modüler ve tamamen özelleştirilebilir eğitim oyunu platformu.

## 📋 İçindekiler
- [Özellikler](#özellikler)
- [Dosya Yapısı](#dosya-yapısı)
- [Kurulum](#kurulum)
- [Kullanım](#kullanım)
- [Editör Kullanımı](#editör-kullanımı)
- [Yeni Özellikler](#yeni-özellikler)
- [Teknik Detaylar](#teknik-detaylar)

---

## ✨ Özellikler

### 🎯 Oyuncu Özellikleri
- ✅ **Çok Kullanıcı Desteği** - Sınırsız kullanıcı profili
- ✅ **Profil Sistemi** - Avatar seçimi, istatistikler
- ✅ **Achievement Sistemi** - 6 farklı başarı rozeti
- ✅ **Level Sistemi** - İlerlemeli zorluk seviyesi
- ✅ **Liderlik Tablosu** - En iyi 10 oyuncu
- ✅ **İpucu Sistemi** - Her soruda ipucu desteği
- ✅ **İstatistikler** - Detaylı performans takibi
- ✅ **Ses Sistemi** - Müzik ve efekt kontrolü

### 🛠️ Editör Özellikleri
- ✅ **Tam CRUD İşlemleri** - Oluştur, Oku, Güncelle, Sil
- ✅ **Kategori Yönetimi** - 6 hazır kategori
- ✅ **Zorluk Seviyeleri** - Kolay, Orta, Zor, Uzman
- ✅ **Bulk Import/Export** - Toplu soru ekleme
- ✅ **Kullanıcı Yönetimi** - Tüm kullanıcıları yönet
- ✅ **Ayar Paneli** - Tema, renk, mesajlar
- ✅ **İstatistik Dashboard** - Anlık veriler
- ✅ **Yedekleme Sistemi** - JSON export/import

### 🎨 Tasarım Özellikleri
- ✅ **Glassmorphism** - Modern cam efekti
- ✅ **Responsive** - Tüm cihazlarda çalışır
- ✅ **Smooth Animasyonlar** - Akıcı geçişler
- ✅ **Dark Mode** - Göz dostu arayüz
- ✅ **Özelleştirilebilir** - Tema, renk, arka plan

---

## 📁 Dosya Yapısı

```
nur-kasifleri/
│
├── index.html                 # Ana oyun dosyası
├── editor.html                # Editör arayüzü
├── style.css                  # Ana stil dosyası
├── editor-style.css           # Editör stilleri
│
├── js/
│   ├── config.js              # Sistem ayarları
│   ├── storage.js             # LocalStorage yönetimi
│   ├── auth.js                # Kullanıcı sistemi
│   ├── game.js                # Oyun motoru
│   ├── ui.js                  # Arayüz yönetimi
│   ├── muavin.js              # Asistan sistemi
│   ├── editor.js              # Editör mantığı
│   └── default-questions.js   # Varsayılan sorular
│
├── assets/
│   ├── sounds/
│   │   ├── click.MP3
│   │   ├── correct.MP3
│   │   ├── wrong.MP3
│   │   ├── finish.MP3
│   │   └── bg_music.mp3
│   │
│   └── images/
│       ├── logo.jpg
│       └── background.mp4
│
└── README.md                  # Bu dosya
```

---

## 🚀 Kurulum

### 1. Dosyaları İndirin
Tüm dosyaları bir klasöre kaydedin.

### 2. Ses Dosyalarını Ekleyin
`assets/sounds/` klasörüne şu dosyaları ekleyin:
- click.MP3
- correct.MP3
- wrong.MP3
- finish.MP3
- bg_music.mp3

### 3. Arka Plan Ekleyin
`assets/images/` klasörüne:
- background.mp4 (veya .jpg/.png)
- logo.jpg

### 4. Oyunu Başlatın
`index.html` dosyasını tarayıcıda açın.

---

## 🎮 Kullanım

### İlk Kullanım
1. Oyunu açın
2. İsminizi girin
3. "BİSMİLLAH" butonuna tıklayın
4. Menüden "OYNA" seçin
5. Bir level seçin ve başlayın!

### Profil Yönetimi
- Avatar değiştirme
- İstatistikleri görme
- Başarıları kontrol etme
- İlerlemeyi sıfırlama

### Çok Kullanıcı
- Giriş ekranında "Kullanıcı Değiştir"
- Kullanıcı listesinden seçim yapın
- Veya yeni kullanıcı oluşturun

### Oyun Mekanikleri
- Her soruda **30 saniye** süre
- Doğru cevap: **+10 puan**
- İpucu kullanma: **-2 puan**
- Level geçiş: **%50 başarı** gerekli

---

## 🛠️ Editör Kullanımı

### Editöre Giriş
1. Menüden "Ayarlar" → "Editörü Aç"
2. Veya `editor.html` dosyasını açın

### Soru Ekleme
1. "Sorular" sekmesi
2. "+ Yeni Soru" butonu
3. Formu doldurun:
   - Soru metni
   - Kategori seç
   - Level belirle
   - Zorluk seç
   - 4 şık gir
   - Doğru cevabı işaretle
   - İpuçları ekle (opsiyonel)
4. "Kaydet"

### Toplu Soru Ekleme
1. Sorularınızı JSON formatında hazırlayın:
```json
[
  {
    "question": "Soru metni?",
    "category": "risale",
    "level": 1,
    "difficulty": "medium",
    "options": ["A", "B", "C", "D"],
    "answer": 0,
    "hints": ["İpucu 1", "İpucu 2"]
  }
]
```
2. "İçe Aktar" butonu
3. JSON dosyasını seç

### Ayar Değiştirme
**Ayarlar** sekmesinde:
- Oyun başlığı
- Ana renk
- Arka plan (video/resim)
- Muavin mesajları
- Oyun mekanikleri

### Yedekleme
**Yedekleme** sekmesi:
- **Yedek İndir**: Tüm verileri JSON olarak kaydet
- **Yedek Yükle**: Önceki yedeği geri yükle
- **Fabrika Ayarları**: Sıfırdan başla

---

## 🆕 Yeni Özellikler (v2.0)

### v1.0'dan Gelen Değişiklikler

#### ✅ Eklenenler
- Çok kullanıcı sistemi
- Achievement sistemi (6 rozet)
- Gelişmiş istatistikler
- Kullanıcı geçiş özelliği
- Liderlik tablosu
- İpucu sistemi
- Zorluk seviyeleri (4 seviye)
- Kategori bazlı soru grupları
- Bulk import/export
- Detaylı editör

#### 🔧 İyileştirmeler
- Modüler kod yapısı (7 JS dosyası)
- Daha az kod, daha çok işlev
- Gelişmiş error handling
- Validasyon sistemi
- Responsive tasarım
- Smooth animasyonlar
- LocalStorage optimizasyonu

#### 🗑️ Kaldırılanlar
- Tekrarlanan kodlar
- Gereksiz dosyalar
- Eski editör sistemi

---

## 🔧 Teknik Detaylar

### Teknolojiler
- **HTML5** - Semantik yapı
- **CSS3** - Glassmorphism, animations
- **Vanilla JavaScript** - Modüler ES6+
- **LocalStorage** - Veri saklama

### Tarayıcı Desteği
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Performans
- Minimal bundle size
- Lazy loading
- Optimized animations
- Efficient DOM operations

### Güvenlik
- XSS koruması
- Input validation
- Safe JSON parsing
- Error boundaries

---

## 📊 Veri Yapısı

### Kullanıcı Objesi
```javascript
{
  id: "timestamp",
  name: "Kullanıcı Adı",
  avatar: "avatar_url",
  role: "player",
  score: 0,
  completedLevels: [1, 2, 3],
  achievements: ["first_win"],
  stats: {
    totalQuestions: 10,
    correctAnswers: 8,
    wrongAnswers: 2,
    totalTime: 250,
    avgTime: 25
  }
}
```

### Soru Objesi
```javascript
{
  id: "unique_id",
  question: "Soru metni?",
  category: "risale",
  level: 1,
  difficulty: "medium",
  options: ["A", "B", "C", "D"],
  answer: 0,
  hints: ["İpucu 1", "İpucu 2"]
}
```

---

## 🎯 Achievement Listesi

| ID | İsim | Açıklama | Puan |
|---|---|---|---|
| first_win | İlk Zafer | İlk leveli tamamla | 50 |
| perfect_level | Mükemmel | Bir leveli hatasız bitir | 100 |
| speed_demon | Hız Canavarı | 10 saniyeden hızlı cevapla | 75 |
| collector | Koleksiyoncu | Tüm avatarları topla | 150 |
| scholar | Alim | 1000 puana ulaş | 200 |
| master | Üstad | Tüm levelleri tamamla | 500 |

---

## 🎨 Özelleştirme

### Renk Değiştirme
CSS içinde:
```css
:root {
  --primary: #FFD700;    /* Ana renk */
  --secondary: #1a2a6c;  /* İkincil renk */
  --accent: #e74c3c;     /* Vurgu renk */
}
```

### Kategori Ekleme
`config.js` içinde:
```javascript
CATEGORIES: [
  { id: "yeni", name: "Yeni Kategori", icon: "🆕", color: "#3498db" }
]
```

### Avatar Ekleme
`config.js` içinde:
```javascript
avatars: [
  "https://yeni-avatar-url.com/avatar.png"
]
```

---

## 🐛 Bilinen Sorunlar

- Safari'de ses otomatik başlamayabilir
- Eski tarayıcılarda glassmorphism çalışmaz
- LocalStorage dolu ise kayıt yapılamaz

---

## 📝 Lisans

Bu proje eğitim amaçlıdır ve özgürce kullanılabilir.

---

## 👨‍💻 Geliştirici Notları

### Kod Standartları
- ES6+ syntax
- Functional programming
- Modüler yapı
- Clear naming conventions
- JSDoc comments (opsiyonel)

### Test Edildi
- ✅ Chrome DevTools
- ✅ Firefox Developer Tools
- ✅ Safari Web Inspector
- ✅ Edge DevTools

### Gelecek Özellikler (v3.0)
- [ ] Multiplayer mod
- [ ] Cloud sync
- [ ] Voice recognition
- [ ] AR/VR desteği
- [ ] Progressive Web App
- [ ] Offline mod

---

## 📞 Destek

Sorun yaşarsanız:
1. Tarayıcı console'unu kontrol edin (F12)
2. LocalStorage'ı temizleyin
3. Cache'i silin
4. Sayfayı yenileyin

---

**🎮 İyi Oyunlar! 🎮**# Nurkasifleri
# Nurkasifleri
