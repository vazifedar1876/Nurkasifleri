// ============================================
// NUR KAŞİFLERİ - KULLANICI YÖNETİMİ
// ============================================

const Auth = {
  currentUser: null,
  
  init() {
    const user = Storage.getCurrentUser();
    if (user) {
      this.currentUser = user;
      return true;
    }
    return false;
  },
  
  // Kullanıcı Girişi
  login(username) {
    if (!username || username.length < 3) {
      throw new Error("İsim en az 3 karakter olmalı!");
    }
    
    const users = Storage.getUsers();
    let user = users.find(u => u.name.toLowerCase() === username.toLowerCase());
    
    if (!user) {
      // Yeni kullanıcı oluştur
      user = Storage.addUser({
        name: username,
        avatar: CONFIG.DEFAULTS.avatars[0],
        role: 'player' // player | admin
      });
    }
    
    Storage.setCurrentUser(user.id);
    this.currentUser = user;
    
    return user;
  },
  
  // Kullanıcı Değiştir
  switchUser(userId) {
    const users = Storage.getUsers();
    const user = users.find(u => u.id === userId);
    
    if (!user) {
      throw new Error("Kullanıcı bulunamadı!");
    }
    
    Storage.setCurrentUser(user.id);
    this.currentUser = user;
    
    return user;
  },
  
  // Çıkış
  logout() {
    Storage.remove('CURRENT_USER');
    this.currentUser = null;
  },
  
  // Profil Güncelle
  updateProfile(updates) {
    if (!this.currentUser) return false;
    
    const success = Storage.updateUser(this.currentUser.id, updates);
    if (success) {
      this.currentUser = Storage.getCurrentUser();
    }
    
    return success;
  },
  
  // Skor Ekle
  addScore(points) {
    if (!this.currentUser) return false;
    
    const newScore = this.currentUser.score + points;
    return this.updateProfile({ score: newScore });
  },
  
  // Level Tamamla
  completeLevel(level, score, stats) {
    if (!this.currentUser) return false;
    
    const completedLevels = [...this.currentUser.completedLevels];
    if (!completedLevels.includes(level)) {
      completedLevels.push(level);
    }
    
    // İstatistikleri güncelle
    const currentStats = this.currentUser.stats || {
      totalQuestions: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      totalTime: 0
    };
    
    const newStats = {
      totalQuestions: currentStats.totalQuestions + stats.total,
      correctAnswers: currentStats.correctAnswers + stats.correct,
      wrongAnswers: currentStats.wrongAnswers + stats.wrong,
      totalTime: currentStats.totalTime + stats.time,
      avgTime: Math.round((currentStats.totalTime + stats.time) / (currentStats.totalQuestions + stats.total))
    };
    
    return this.updateProfile({
      completedLevels,
      stats: newStats,
      score: this.currentUser.score + score
    });
  },
  
  // Achievement Kontrol
  checkAchievements(context) {
    if (!this.currentUser) return [];
    
    const unlockedAchievements = [];
    const userAchievements = this.currentUser.achievements || [];
    
    CONFIG.ACHIEVEMENTS.forEach(achievement => {
      if (userAchievements.includes(achievement.id)) return;
      
      let unlocked = false;
      
      switch(achievement.id) {
        case 'first_win':
          unlocked = this.currentUser.completedLevels.length === 1;
          break;
        case 'perfect_level':
          unlocked = context.perfectLevel === true;
          break;
        case 'speed_demon':
          unlocked = context.avgTime && context.avgTime < 10;
          break;
        case 'collector':
          unlocked = this.currentUser.unlockedAvatars?.length === CONFIG.DEFAULTS.avatars.length;
          break;
        case 'scholar':
          unlocked = this.currentUser.score >= 1000;
          break;
        case 'master':
          unlocked = this.currentUser.completedLevels.length >= Storage.getQuestions().filter(q => q.level).length;
          break;
      }
      
      if (unlocked) {
        Storage.addAchievement(this.currentUser.id, achievement.id);
        unlockedAchievements.push(achievement);
      }
    });
    
    return unlockedAchievements;
  },
  
  // Tüm Kullanıcıları Getir
  getAllUsers() {
    return Storage.getUsers();
  },
  
  // İlerlemeyi Sıfırla
  resetProgress() {
    if (!this.currentUser) return false;
    
    return this.updateProfile({
      score: 0,
      completedLevels: [],
      achievements: [],
      stats: {
        totalQuestions: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        totalTime: 0,
        avgTime: 0
      }
    });
  },
  
  // Kullanıcı Sil
  deleteAccount(userId) {
    const success = Storage.deleteUser(userId);
    if (success && this.currentUser?.id === userId) {
      this.logout();
    }
    return success;
  }
};