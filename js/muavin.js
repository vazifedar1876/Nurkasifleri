// ============================================
// NUR KAŞİFLERİ - MUAVİN ASİSTAN SİSTEMİ
// ============================================

const Muavin = {
  config: {},
  messageQueue: [],
  isShowing: false,
  
  init() {
    this.config = Storage.getConfig().muavin;
    this.updateUI();
  },
  
  updateUI() {
    const img = document.getElementById('muavin-img');
    const name = document.getElementById('muavin-name-tag');
    
    if (img) img.src = this.config.avatar;
    if (name) name.textContent = this.config.name;
  },
  
  // Mesaj Göster
  say(message, duration = 4000) {
    const bubble = document.getElementById('muavin-txt');
    if (!bubble) return;
    
    // Önceki mesaj gösteriliyorsa kuyruğa ekle
    if (this.isShowing) {
      this.messageQueue.push({ message, duration });
      return;
    }
    
    this.isShowing = true;
    bubble.textContent = message;
    bubble.classList.add('show');
    
    // Karaktere göre ses çal (opsiyonel)
    this.playVoice(message);
    
    setTimeout(() => {
      bubble.classList.remove('show');
      this.isShowing = false;
      
      // Kuyrukta mesaj varsa göster
      if (this.messageQueue.length > 0) {
        const next = this.messageQueue.shift();
        setTimeout(() => this.say(next.message, next.duration), 300);
      }
    }, duration);
  },
  
  // Belirli elemente işaret et
  pointAt(elementId, message) {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    const hand = document.getElementById('hand');
    if (!hand) return;
    
    const rect = el.getBoundingClientRect();
    
    hand.style.top = `${rect.top + rect.height / 2}px`;
    hand.style.left = `${rect.right + 10}px`;
    hand.classList.add('active');
    
    if (message) this.say(message);
    
    setTimeout(() => hand.classList.remove('active'), 3000);
  },
  
  // Animasyon Tetikle
  animate(type = 'idle') {
    const img = document.getElementById('muavin-img');
    if (!img) return;
    
    img.classList.remove('idle', 'happy', 'sad', 'thinking');
    img.classList.add(type);
    
    if (type !== 'idle') {
      setTimeout(() => {
        img.classList.remove(type);
        img.classList.add('idle');
      }, 2000);
    }
  },
  
  // Ses Efekti (TTS benzeri)
  playVoice(message) {
    // Basit bir beep sesi ile karakter ilüzyonu
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const chars = message.length;
    const duration = Math.min(chars * 30, 1000); // Max 1 saniye
    
    for (let i = 0; i < Math.min(chars, 10); i++) {
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(context.destination);
      
      oscillator.frequency.value = 600 + (i * 50);
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.05, context.currentTime + (i * 0.05));
      gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + (i * 0.05) + 0.1);
      
      oscillator.start(context.currentTime + (i * 0.05));
      oscillator.stop(context.currentTime + (i * 0.05) + 0.1);
    }
  },
  
  // Durum Mesajları
  welcome() {
    this.say(this.config.welcomeMsg);
    this.animate('happy');
  },
  
  correct() {
    this.say(this.config.correctMsg);
    this.animate('happy');
  },
  
  wrong() {
    this.say(this.config.wrongMsg);
    this.animate('sad');
  },
  
  thinking() {
    this.say("Düşünüyorum... 🤔");
    this.animate('thinking');
  },
  
  // Rastgele Motivasyon
  motivate() {
    const messages = [
      "Sen yaparsın! 💪",
      "Harika gidiyorsun! ⭐",
      "Devam et! 🚀",
      "Çok iyisin! 🌟",
      "Mükemmel! 👏"
    ];
    
    const random = messages[Math.floor(Math.random() * messages.length)];
    this.say(random);
  },
  
  // Tutorial
  showTutorial(step) {
    const tutorials = {
      login: {
        element: 'inp-name',
        message: "Buraya ismini yaz ve başla!"
      },
      menu: {
        element: 'card-play',
        message: "Oyuna başlamak için buraya tıkla!"
      },
      map: {
        element: 'level-list',
        message: "Bir level seç ve maceraya atıl!"
      }
    };
    
    const tutorial = tutorials[step];
    if (tutorial) {
      this.pointAt(tutorial.element, tutorial.message);
    }
  }
};

// Ses Yöneticisi
const Audio = {
  sounds: {},
  musicVolume: 0.3,
  sfxVolume: 0.5,
  
  init() {
    this.sounds = {
      click: document.getElementById('sfx-click'),
      correct: document.getElementById('sfx-correct'),
      wrong: document.getElementById('sfx-wrong'),
      finish: document.getElementById('sfx-finish'),
      music: document.getElementById('bg-music')
    };
    
    // Müzik otomatik başlatma
    document.body.addEventListener('click', () => {
      if (this.sounds.music && this.sounds.music.paused) {
        this.sounds.music.volume = this.musicVolume;
        this.sounds.music.play().catch(() => {});
      }
    }, { once: true });
  },
  
  play(soundId) {
    const sound = this.sounds[soundId];
    if (!sound) return;
    
    sound.currentTime = 0;
    sound.volume = soundId === 'music' ? this.musicVolume : this.sfxVolume;
    sound.play().catch(() => {});
  },
  
  stop(soundId) {
    const sound = this.sounds[soundId];
    if (sound) sound.pause();
  },
  
  setMusicVolume(volume) {
    this.musicVolume = volume;
    if (this.sounds.music) {
      this.sounds.music.volume = volume;
    }
  },
  
  setSfxVolume(volume) {
    this.sfxVolume = volume;
  },
  
  toggleMusic() {
    if (this.sounds.music.paused) {
      this.sounds.music.play();
    } else {
      this.sounds.music.pause();
    }
  }
};