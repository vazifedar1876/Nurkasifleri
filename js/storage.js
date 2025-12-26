// ============================================
// NUR KAŞİFLERİ - STORAGE MANAGER
// ============================================

const Storage = {
  
  // Temel İşlemler
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(CONFIG.STORAGE_KEYS[key] || key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error(`Storage get error for ${key}:`, e);
      return defaultValue;
    }
  },
  
  set(key, value) {
    try {
      localStorage.setItem(CONFIG.STORAGE_KEYS[key] || key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error(`Storage set error for ${key}:`, e);
      return false;
    }
  },
  
  remove(key) {
    try {
      localStorage.removeItem(CONFIG.STORAGE_KEYS[key] || key);
      return true;
    } catch (e) {
      console.error(`Storage remove error for ${key}:`, e);
      return false;
    }
  },
  
  clear() {
    Object.values(CONFIG.STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  },
  
  // Kullanıcı İşlemleri
  getUsers() {
    return this.get('USERS', []);
  },
  
  saveUsers(users) {
    return this.set('USERS', users);
  },
  
  getCurrentUser() {
    const userId = this.get('CURRENT_USER');
    if (!userId) return null;
    
    const users = this.getUsers();
    return users.find(u => u.id === userId) || null;
  },
  
  setCurrentUser(userId) {
    return this.set('CURRENT_USER', userId);
  },
  
  addUser(userData) {
    const users = this.getUsers();
    const newUser = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      score: 0,
      completedLevels: [],
      achievements: [],
      stats: {
        totalQuestions: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        totalTime: 0,
        avgTime: 0
      },
      ...userData
    };
    
    users.push(newUser);
    this.saveUsers(users);
    return newUser;
  },
  
  updateUser(userId, updates) {
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === userId);
    
    if (index === -1) return false;
    
    users[index] = { ...users[index], ...updates, updatedAt: new Date().toISOString() };
    return this.saveUsers(users);
  },
  
  deleteUser(userId) {
    const users = this.getUsers();
    const filtered = users.filter(u => u.id !== userId);
    return this.saveUsers(filtered);
  },
  
  // Soru İşlemleri
  getQuestions() {
    return this.get('QUESTIONS', DEFAULT_QUESTIONS);
  },
  
  saveQuestions(questions) {
    return this.set('QUESTIONS', questions);
  },
  
  addQuestion(question) {
    const questions = this.getQuestions();
    const newQuestion = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...question
    };
    questions.push(newQuestion);
    return this.saveQuestions(questions);
  },
  
  updateQuestion(id, updates) {
    const questions = this.getQuestions();
    const index = questions.findIndex(q => q.id === id);
    
    if (index === -1) return false;
    
    questions[index] = { ...questions[index], ...updates };
    return this.saveQuestions(questions);
  },
  
  deleteQuestion(id) {
    const questions = this.getQuestions();
    const filtered = questions.filter(q => q.id !== id);
    return this.saveQuestions(filtered);
  },
  
  // Config İşlemleri
  getConfig() {
    return this.get('CONFIG', CONFIG.DEFAULTS);
  },
  
  saveConfig(config) {
    return this.set('CONFIG', config);
  },
  
  // Achievement İşlemleri
  getAchievements(userId) {
    const user = this.getUsers().find(u => u.id === userId);
    return user ? user.achievements || [] : [];
  },
  
  addAchievement(userId, achievementId) {
    const users = this.getUsers();
    const user = users.find(u => u.id === userId);
    
    if (!user || user.achievements.includes(achievementId)) return false;
    
    user.achievements.push(achievementId);
    user.score += CONFIG.ACHIEVEMENTS.find(a => a.id === achievementId)?.points || 0;
    
    return this.saveUsers(users);
  },
  
  // Export/Import
  exportAll() {
    return {
      version: CONFIG.VERSION,
      exportDate: new Date().toISOString(),
      config: this.getConfig(),
      questions: this.getQuestions(),
      users: this.getUsers()
    };
  },
  
  importAll(data) {
    try {
      if (data.config) this.saveConfig(data.config);
      if (data.questions) this.saveQuestions(data.questions);
      if (data.users) this.saveUsers(data.users);
      return true;
    } catch (e) {
      console.error('Import error:', e);
      return false;
    }
  },
  
  // İstatistikler
  getLeaderboard(limit = 10) {
    const users = this.getUsers();
    return users
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(u => ({
        id: u.id,
        name: u.name,
        avatar: u.avatar,
        score: u.score,
        levels: u.completedLevels.length
      }));
  }
};