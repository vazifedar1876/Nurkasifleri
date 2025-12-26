// ============================================
// NUR KAŞİFLERİ - KONFIGURASYON
// ============================================

const CONFIG = {
  VERSION: "2.0.0",
  
  // Varsayılan Ayarlar
  DEFAULTS: {
    meta: {
      title: "Nur Kaşifleri",
      subtitle: "İlim Yolculuğu",
      version: "2.0"
    },
    
    theme: {
      primary: "#FFD700",
      secondary: "#1a2a6c",
      accent: "#e74c3c",
      bgType: "video", // video | image | gradient
      bgUrl: "background.mp4"
    },
    
    muavin: {
      name: "Muavin",
      avatar: "https://cdn-icons-png.flaticon.com/512/4712/4712109.png",
      welcomeMsg: "Selamunaleyküm! İlim yolculuğuna hazır mısın?",
      correctMsg: "Maşaallah! Çok güzel! ✨",
      wrongMsg: "Tüh, olmadı. Bir daha dene! 💪",
      hintMsg: "İşte sana bir ipucu:",
      levelCompleteMsg: "Level tamamlandı! İyi iş! 🎉"
    },
    
    game: {
      timePerQuestion: 30, // saniye
      passPercentage: 50, // %50 başarı
      pointsPerCorrect: 10,
      pointsPerWrong: 0,
      hintsEnabled: true,
      soundEnabled: true,
      musicVolume: 0.3
    },
    
    avatars: [
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      "https://cdn-icons-png.flaticon.com/512/3135/3135768.png",
      "https://cdn-icons-png.flaticon.com/512/1999/1999625.png",
      "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
      "https://cdn-icons-png.flaticon.com/512/3135/3135789.png",
      "https://cdn-icons-png.flaticon.com/512/924/924874.png"
    ]
  },
  
  // LocalStorage Anahtarları
  STORAGE_KEYS: {
    CONFIG: "nk_config_v2",
    QUESTIONS: "nk_questions_v2",
    USERS: "nk_users_v2",
    CURRENT_USER: "nk_current_user_v2",
    ACHIEVEMENTS: "nk_achievements_v2"
  },
  
  // Kategoriler
  CATEGORIES: [
    { id: "risale", name: "Risale-i Nur", icon: "📖", color: "#FFD700" },
    { id: "siyer", name: "Siyer", icon: "🕌", color: "#2ecc71" },
    { id: "fıkıh", name: "Fıkıh", icon: "⚖️", color: "#3498db" },
    { id: "akaid", name: "Akaid", icon: "💫", color: "#9b59b6" },
    { id: "ahlak", name: "Ahlak", icon: "❤️", color: "#e74c3c" },
    { id: "tefsir", name: "Tefsir", icon: "📜", color: "#f39c12" }
  ],
  
  // Achievement Sistemleri
  ACHIEVEMENTS: [
    { id: "first_win", name: "İlk Zafer", desc: "İlk leveli tamamla", icon: "🎯", points: 50 },
    { id: "perfect_level", name: "Mükemmel", desc: "Bir leveli hatasız bitir", icon: "⭐", points: 100 },
    { id: "speed_demon", name: "Hız Canavarı", desc: "10 saniyeden hızlı cevapla", icon: "⚡", points: 75 },
    { id: "collector", name: "Koleksiyoncu", desc: "Tüm avatarları topla", icon: "🎨", points: 150 },
    { id: "scholar", name: "Alim", desc: "1000 puana ulaş", icon: "🎓", points: 200 },
    { id: "master", name: "Üstad", desc: "Tüm levelleri tamamla", icon: "👑", points: 500 }
  ],
  
  // Zorluk Seviyeleri
  DIFFICULTY: {
    easy: { name: "Kolay", time: 40, points: 5, color: "#2ecc71" },
    medium: { name: "Orta", time: 30, points: 10, color: "#f39c12" },
    hard: { name: "Zor", time: 20, points: 15, color: "#e74c3c" },
    expert: { name: "Uzman", time: 15, points: 25, color: "#9b59b6" }
  }
};

// Freeze to prevent modifications
Object.freeze(CONFIG);