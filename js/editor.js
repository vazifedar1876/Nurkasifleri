// ============================================
// NUR KAŞİFLERİ - EDITOR MANAGER
// ============================================

const Editor = {
  currentTab: 'questions',
  editingQuestion: null,
  
  init() {
    this.loadData();
    this.setupEventListeners();
  },
  
  setupEventListeners() {
    // Form submit handlers
    const qForm = document.getElementById('question-form');
    if (qForm) {
      qForm.onsubmit = (e) => {
        e.preventDefault();
        this.saveQuestion();
      };
    }
  },
  
  // Tab Değiştir
  switchTab(tab) {
    this.currentTab = tab;
    
    // Tab butonlarını güncelle
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Panel göster
    document.querySelectorAll('.editor-panel').forEach(panel => {
      panel.style.display = 'none';
    });
    document.getElementById(`panel-${tab}`).style.display = 'block';
    
    // İlgili verileri yükle
    this.loadData();
  },
  
  // Veri Yükleme
  loadData() {
    switch(this.currentTab) {
      case 'questions':
        this.renderQuestions();
        break;
      case 'users':
        this.renderUsers();
        break;
      case 'settings':
        this.loadSettings();
        break;
      case 'stats':
        this.renderStats();
        break;
    }
  },
  
  // ========== SORU YÖNETİMİ ==========
  
  renderQuestions() {
    const questions = Storage.getQuestions();
    const container = document.getElementById('questions-list');
    
    if (!container) return;
    
    // Kategoriye göre grupla
    const grouped = {};
    questions.forEach(q => {
      const cat = q.category || 'Diğer';
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push(q);
    });
    
    container.innerHTML = '';
    
    Object.entries(grouped).forEach(([category, qs]) => {
      const catDiv = document.createElement('div');
      catDiv.className = 'category-group';
      catDiv.innerHTML = `<h3>${category} (${qs.length} soru)</h3>`;
      
      const qList = document.createElement('div');
      qList.className = 'question-items';
      
      qs.forEach(q => {
        const qDiv = document.createElement('div');
        qDiv.className = 'question-item';
        qDiv.innerHTML = `
          <div class="q-header">
            <span class="q-level">L${q.level}</span>
            <span class="q-difficulty ${q.difficulty}">${q.difficulty || 'medium'}</span>
          </div>
          <div class="q-text">${q.question}</div>
          <div class="q-actions">
            <button onclick="Editor.editQuestion('${q.id}')" class="btn-sm btn-edit">✏️ Düzenle</button>
            <button onclick="Editor.duplicateQuestion('${q.id}')" class="btn-sm">📋 Kopyala</button>
            <button onclick="Editor.deleteQuestion('${q.id}')" class="btn-sm btn-danger">🗑️ Sil</button>
          </div>
        `;
        qList.appendChild(qDiv);
      });
      
      catDiv.appendChild(qList);
      container.appendChild(catDiv);
    });
  },
  
  newQuestion() {
    this.editingQuestion = null;
    this.showQuestionModal();
  },
  
  editQuestion(id) {
    const questions = Storage.getQuestions();
    this.editingQuestion = questions.find(q => q.id === id);
    
    if (!this.editingQuestion) return;
    
    this.showQuestionModal();
    this.fillQuestionForm();
  },
  
  showQuestionModal() {
    const modal = document.getElementById('question-modal');
    if (modal) modal.style.display = 'flex';
  },
  
  hideQuestionModal() {
    const modal = document.getElementById('question-modal');
    if (modal) modal.style.display = 'none';
    this.editingQuestion = null;
  },
  
  fillQuestionForm() {
    if (!this.editingQuestion) return;
    
    document.getElementById('q-text').value = this.editingQuestion.question;
    document.getElementById('q-category').value = this.editingQuestion.category || '';
    document.getElementById('q-level').value = this.editingQuestion.level || 1;
    document.getElementById('q-difficulty').value = this.editingQuestion.difficulty || 'medium';
    
    // Şıklar
    this.editingQuestion.options.forEach((opt, i) => {
      const input = document.getElementById(`q-opt-${i}`);
      if (input) input.value = opt;
    });
    
    document.getElementById('q-answer').value = this.editingQuestion.answer;
    
    // İpuçları
    const hints = this.editingQuestion.hints || [];
    document.getElementById('q-hints').value = hints.join('\n');
  },
  
  saveQuestion() {
    const formData = {
      question: document.getElementById('q-text').value,
      category: document.getElementById('q-category').value,
      level: parseInt(document.getElementById('q-level').value),
      difficulty: document.getElementById('q-difficulty').value,
      options: [
        document.getElementById('q-opt-0').value,
        document.getElementById('q-opt-1').value,
        document.getElementById('q-opt-2').value,
        document.getElementById('q-opt-3').value
      ],
      answer: parseInt(document.getElementById('q-answer').value),
      hints: document.getElementById('q-hints').value.split('\n').filter(h => h.trim())
    };
    
    // Validasyon
    if (!formData.question.trim()) {
      alert('Soru metni boş olamaz!');
      return;
    }
    
    if (formData.options.some(opt => !opt.trim())) {
      alert('Tüm şıklar doldurulmalı!');
      return;
    }
    
    if (this.editingQuestion) {
      // Güncelle
      Storage.updateQuestion(this.editingQuestion.id, formData);
    } else {
      // Yeni ekle
      Storage.addQuestion(formData);
    }
    
    this.hideQuestionModal();
    this.renderQuestions();
  },
  
  duplicateQuestion(id) {
    const questions = Storage.getQuestions();
    const original = questions.find(q => q.id === id);
    
    if (!original) return;
    
    const duplicate = {
      ...original,
      question: original.question + ' (Kopya)'
    };
    
    delete duplicate.id;
    delete duplicate.createdAt;
    
    Storage.addQuestion(duplicate);
    this.renderQuestions();
  },
  
  deleteQuestion(id) {
    if (!confirm('Bu soruyu silmek istediğinden emin misin?')) return;
    
    Storage.deleteQuestion(id);
    this.renderQuestions();
  },
  
  // Bulk İşlemler
  bulkImport() {
    const input = document.getElementById('bulk-import-file');
    const file = input.files[0];
    
    if (!file) {
      alert('Dosya seçin!');
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        if (!Array.isArray(data)) {
          throw new Error('Geçersiz format!');
        }
        
        // Mevcut sorulara ekle
        const current = Storage.getQuestions();
        const merged = [...current, ...data];
        
        Storage.saveQuestions(merged);
        this.renderQuestions();
        
        alert(`${data.length} soru başarıyla içe aktarıldı!`);
      } catch (err) {
        alert('Hata: ' + err.message);
      }
    };
    
    reader.readAsText(file);
  },
  
  bulkExport() {
    const questions = Storage.getQuestions();
    const dataStr = JSON.stringify(questions, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `nur-sorular-${Date.now()}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
  },
  
  // ========== KULLANICI YÖNETİMİ ==========
  
  renderUsers() {
    const users = Storage.getUsers();
    const container = document.getElementById('users-management-list');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    users.forEach(user => {
      const div = document.createElement('div');
      div.className = 'user-management-item';
      
      div.innerHTML = `
        <div class="user-header">
          <img src="${user.avatar}" class="user-avatar-sm">
          <div class="user-details">
            <div class="user-name">${user.name}</div>
            <div class="user-role">${user.role || 'player'}</div>
          </div>
        </div>
        <div class="user-stats-grid">
          <div><strong>${user.score}</strong><br>Puan</div>
          <div><strong>${user.completedLevels?.length || 0}</strong><br>Level</div>
          <div><strong>${user.achievements?.length || 0}</strong><br>Başarı</div>
        </div>
        <div class="user-actions">
          <button onclick="Editor.editUser('${user.id}')" class="btn-sm">Düzenle</button>
          <button onclick="Editor.resetUserProgress('${user.id}')" class="btn-sm btn-warning">Sıfırla</button>
          <button onclick="Editor.deleteUser('${user.id}')" class="btn-sm btn-danger">Sil</button>
        </div>
      `;
      
      container.appendChild(div);
    });
  },
  
  resetUserProgress(userId) {
    if (!confirm('Kullanıcının tüm ilerlemesi silinecek! Emin misin?')) return;
    
    Storage.updateUser(userId, {
      score: 0,
      completedLevels: [],
      achievements: [],
      stats: { totalQuestions: 0, correctAnswers: 0, wrongAnswers: 0, totalTime: 0, avgTime: 0 }
    });
    
    this.renderUsers();
  },
  
  deleteUser(userId) {
    if (!confirm('Kullanıcı tamamen silinecek! Emin misin?')) return;
    
    Storage.deleteUser(userId);
    this.renderUsers();
  },
  
  // ========== AYARLAR ==========
  
  loadSettings() {
    const config = Storage.getConfig();
    
    // Meta
    document.getElementById('set-title').value = config.meta.title;
    document.getElementById('set-subtitle').value = config.meta.subtitle;
    
    // Tema
    document.getElementById('set-primary').value = config.theme.primary;
    document.getElementById('set-bg-type').value = config.theme.bgType;
    document.getElementById('set-bg-url').value = config.theme.bgUrl;
    
    // Muavin
    document.getElementById('set-muavin-name').value = config.muavin.name;
    document.getElementById('set-muavin-avatar').value = config.muavin.avatar;
    document.getElementById('set-muavin-welcome').value = config.muavin.welcomeMsg;
    document.getElementById('set-muavin-correct').value = config.muavin.correctMsg;
    document.getElementById('set-muavin-wrong').value = config.muavin.wrongMsg;
    
    // Oyun
    document.getElementById('set-time').value = config.game.timePerQuestion;
    document.getElementById('set-pass-percent').value = config.game.passPercentage;
    document.getElementById('set-points').value = config.game.pointsPerCorrect;
  },
  
  saveSettings() {
    const config = Storage.getConfig();
    
    config.meta.title = document.getElementById('set-title').value;
    config.meta.subtitle = document.getElementById('set-subtitle').value;
    
    config.theme.primary = document.getElementById('set-primary').value;
    config.theme.bgType = document.getElementById('set-bg-type').value;
    config.theme.bgUrl = document.getElementById('set-bg-url').value;
    
    config.muavin.name = document.getElementById('set-muavin-name').value;
    config.muavin.avatar = document.getElementById('set-muavin-avatar').value;
    config.muavin.welcomeMsg = document.getElementById('set-muavin-welcome').value;
    config.muavin.correctMsg = document.getElementById('set-muavin-correct').value;
    config.muavin.wrongMsg = document.getElementById('set-muavin-wrong').value;
    
    config.game.timePerQuestion = parseInt(document.getElementById('set-time').value);
    config.game.passPercentage = parseInt(document.getElementById('set-pass-percent').value);
    config.game.pointsPerCorrect = parseInt(document.getElementById('set-points').value);
    
    Storage.saveConfig(config);
    alert('Ayarlar kaydedildi! Oyunu yenileyin.');
  },
  
  // ========== İSTATİSTİKLER ==========
  
  renderStats() {
    const users = Storage.getUsers();
    const questions = Storage.getQuestions();
    const container = document.getElementById('stats-panel');
    
    if (!container) return;
    
    // Toplam istatistikler
    const totalScore = users.reduce((sum, u) => sum + (u.score || 0), 0);
    const totalLevels = users.reduce((sum, u) => sum + (u.completedLevels?.length || 0), 0);
    
    container.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">${users.length}</div>
          <div class="stat-label">Toplam Kullanıcı</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${questions.length}</div>
          <div class="stat-label">Toplam Soru</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${totalScore}</div>
          <div class="stat-label">Toplam Puan</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${totalLevels}</div>
          <div class="stat-label">Tamamlanan Level</div>
        </div>
      </div>
    `;
  },
  
  // ========== BACKUP ==========
  
  exportBackup() {
    const data = Storage.exportAll();
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `nur-yedek-${Date.now()}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
  },
  
  importBackup() {
    const input = document.getElementById('backup-import-file');
    const file = input.files[0];
    
    if (!file) {
      alert('Dosya seçin!');
      return;
    }
    
    if (!confirm('UYARI: Mevcut tüm veriler silinecek! Devam edilsin mi?')) {
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        Storage.importAll(data);
        alert('Yedek başarıyla yüklendi! Sayfa yenilenecek.');
        location.reload();
      } catch (err) {
        alert('Hata: ' + err.message);
      }
    };
    
    reader.readAsText(file);
  },
  
  resetFactory() {
    if (!confirm('TÜM VERİLER SİLİNECEK ve fabrika ayarlarına dönülecek! EMİN MİSİNİZ?')) {
      return;
    }
    
    if (!confirm('Son kez soruyorum: Gerçekten EMİN MİSİNİZ?')) {
      return;
    }
    
    Storage.clear();
    alert('Tüm veriler silindi! Sayfa yenilenecek.');
    location.reload();
  }
};