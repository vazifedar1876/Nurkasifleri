// ============================================
// NUR KAŞİFLERİ - OYUN MOTORU
// ============================================

const GameEngine = {
  config: {},
  questions: [],
  
  state: {
    currentLevel: 1,
    currentQuestionIndex: 0,
    levelQuestions: [],
    score: 0,
    timer: null,
    startTime: null,
    questionStartTime: null,
    stats: {
      total: 0,
      correct: 0,
      wrong: 0,
      time: 0
    },
    usedHints: 0
  },
  
  // İlk Başlatma
  init() {
    this.config = Storage.getConfig();
    this.questions = Storage.getQuestions();
    this.applyTheme();
  },
  
  // Tema Uygula
  applyTheme() {
    const root = document.documentElement;
    root.style.setProperty('--primary', this.config.theme.primary);
    root.style.setProperty('--secondary', this.config.theme.secondary);
    
    // Arka plan
    const bgWrap = document.getElementById('bg-wrapper');
    if (bgWrap) {
      bgWrap.innerHTML = '';
      if (this.config.theme.bgType === 'video') {
        bgWrap.innerHTML = `<video id="bg-media" autoplay muted loop playsinline>
          <source src="${this.config.theme.bgUrl}" type="video/mp4">
        </video>`;
      } else {
        bgWrap.innerHTML = `<img id="bg-media" src="${this.config.theme.bgUrl}">`;
      }
    }
    
    // Metin güncellemeleri
    UI.updateText('lbl-title', this.config.meta.title);
    UI.updateText('lbl-subtitle', this.config.meta.subtitle);
    document.title = this.config.meta.title;
  },
  
  // Level Listesi
  getLevels() {
    const levels = {};
    this.questions.forEach(q => {
      if (!levels[q.level]) {
        levels[q.level] = {
          level: q.level,
          questions: [],
          isLocked: false,
          isCompleted: false
        };
      }
      levels[q.level].questions.push(q);
    });
    
    // Kilit ve tamamlanma durumunu belirle
    const user = Auth.currentUser;
    Object.values(levels).forEach(lvl => {
      lvl.isCompleted = user?.completedLevels.includes(lvl.level) || false;
      lvl.isLocked = lvl.level > 1 && !user?.completedLevels.includes(lvl.level - 1);
    });
    
    return Object.values(levels).sort((a, b) => a.level - b.level);
  },
  
  // Level Başlat
  startLevel(level) {
    this.state.currentLevel = level;
    this.state.currentQuestionIndex = 0;
    this.state.score = 0;
    this.state.usedHints = 0;
    this.state.startTime = Date.now();
    this.state.stats = { total: 0, correct: 0, wrong: 0, time: 0 };
    
    // Level sorularını filtrele ve karıştır
    this.state.levelQuestions = this.questions
      .filter(q => q.level === level)
      .sort(() => Math.random() - 0.5);
    
    if (this.state.levelQuestions.length === 0) {
      Muavin.say("Bu level için henüz soru eklenmemiş!");
      return false;
    }
    
    UI.navigate('scr-game');
    this.loadQuestion();
    return true;
  },
  
  // Soru Yükle
  loadQuestion() {
    clearInterval(this.state.timer);
    
    const q = this.state.levelQuestions[this.state.currentQuestionIndex];
    if (!q) return this.endLevel();
    
    this.state.questionStartTime = Date.now();
    
    // UI Güncelle
    UI.updateText('q-text', q.question);
    UI.updateText('game-lvl', `Level ${this.state.currentLevel}`);
    UI.updateText('game-score', `${this.state.score} Puan`);
    
    // Şıkları göster
    const container = document.getElementById('opt-container');
    container.innerHTML = '';
    
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.textContent = opt;
      btn.onclick = () => this.checkAnswer(i, btn);
      container.appendChild(btn);
    });
    
    // Timer başlat
    const timeLimit = CONFIG.DIFFICULTY[q.difficulty || 'medium'].time;
    this.startTimer(timeLimit);
    
    // İpucu butonu
    if (this.config.game.hintsEnabled && q.hints && q.hints.length > 0) {
      UI.show('btn-hint');
    } else {
      UI.hide('btn-hint');
    }
  },
  
  // Timer
  startTimer(seconds) {
    let timeLeft = seconds;
    const timerBar = document.getElementById('timer-bar');
    
    timerBar.style.width = '100%';
    timerBar.style.transition = 'none';
    
    setTimeout(() => {
      timerBar.style.transition = `width ${seconds}s linear`;
      timerBar.style.width = '0%';
    }, 50);
    
    this.state.timer = setInterval(() => {
      timeLeft--;
      
      if (timeLeft <= 0) {
        clearInterval(this.state.timer);
        this.timeUp();
      }
    }, 1000);
  },
  
  // Cevap Kontrol
  checkAnswer(selectedIndex, btn) {
    clearInterval(this.state.timer);
    
    const q = this.state.levelQuestions[this.state.currentQuestionIndex];
    const isCorrect = selectedIndex === q.answer;
    
    // Zamanı hesapla
    const timeTaken = Math.round((Date.now() - this.state.questionStartTime) / 1000);
    
    // Stats güncelle
    this.state.stats.total++;
    this.state.stats.time += timeTaken;
    
    if (isCorrect) {
      btn.classList.add('opt-correct');
      Audio.play('correct');
      
      const points = CONFIG.DIFFICULTY[q.difficulty || 'medium'].points;
      this.state.score += points;
      this.state.stats.correct++;
      
      Muavin.say(this.config.muavin.correctMsg);
      
      setTimeout(() => this.nextQuestion(), 1500);
    } else {
      btn.classList.add('opt-wrong');
      Audio.play('wrong');
      
      this.state.stats.wrong++;
      
      // Doğru cevabı göster
      const allBtns = document.querySelectorAll('.opt-btn');
      allBtns[q.answer].classList.add('opt-correct');
      
      Muavin.say(this.config.muavin.wrongMsg);
      
      setTimeout(() => this.nextQuestion(), 2500);
    }
    
    UI.updateText('game-score', `${this.state.score} Puan`);
  },
  
  // Süre Doldu
  timeUp() {
    const q = this.state.levelQuestions[this.state.currentQuestionIndex];
    const allBtns = document.querySelectorAll('.opt-btn');
    
    allBtns[q.answer].classList.add('opt-correct');
    this.state.stats.wrong++;
    this.state.stats.total++;
    
    Audio.play('wrong');
    Muavin.say("Süre doldu! ⏰");
    
    setTimeout(() => this.nextQuestion(), 2000);
  },
  
  // İpucu Göster
  showHint() {
    const q = this.state.levelQuestions[this.state.currentQuestionIndex];
    if (!q.hints || q.hints.length === 0) return;
    
    const hint = q.hints[Math.min(this.state.usedHints, q.hints.length - 1)];
    Muavin.say(`${this.config.muavin.hintMsg} ${hint}`);
    
    this.state.usedHints++;
    this.state.score = Math.max(0, this.state.score - 2); // İpucu cezası
    
    UI.updateText('game-score', `${this.state.score} Puan`);
  },
  
  // Sonraki Soru
  nextQuestion() {
    this.state.currentQuestionIndex++;
    
    if (this.state.currentQuestionIndex < this.state.levelQuestions.length) {
      this.loadQuestion();
    } else {
      this.endLevel();
    }
  },
  
  // Level Bitir
  endLevel() {
    clearInterval(this.state.timer);
    Audio.play('finish');
    
    const totalQuestions = this.state.levelQuestions.length;
    const passScore = Math.ceil(totalQuestions * (this.config.game.passPercentage / 100)) * 5;
    const isPassed = this.state.score >= passScore;
    
    if (isPassed) {
      Auth.completeLevel(this.state.currentLevel, this.state.score, this.state.stats);
      
      // Achievement kontrol
      const context = {
        perfectLevel: this.state.stats.correct === this.state.stats.total,
        avgTime: this.state.stats.time / this.state.stats.total
      };
      
      const achievements = Auth.checkAchievements(context);
      
      Muavin.say(this.config.muavin.levelCompleteMsg);
      
      // Achievement bildirim
      if (achievements.length > 0) {
        setTimeout(() => {
          achievements.forEach(ach => {
            UI.showAchievement(ach);
          });
        }, 2000);
      }
    } else {
      Muavin.say(`Başaramadın. ${passScore} puana ihtiyacın var.`);
    }
    
    setTimeout(() => UI.navigate('scr-map'), 3000);
  },
  
  // Level'dan Çık
  quitLevel() {
    clearInterval(this.state.timer);
    UI.navigate('scr-map');
  },
  
  // Ses Seviyesi
  setMusicVolume(volume) {
    const music = document.getElementById('bg-music');
    if (music) music.volume = volume / 100;
  }
};