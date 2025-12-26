// ============================================
// NUR KAŞİFLERİ - UI MANAGER
// ============================================

const UI = {
  currentScreen: null,
  
  // Ekran Geçişi
  navigate(screenId) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    
    const screen = document.getElementById(screenId);
    if (screen) {
      screen.classList.add('active');
      this.currentScreen = screenId;
      Audio.play('click');
      
      // Ekrana özel yüklemeler
      this.onScreenLoad(screenId);
    }
  },
  
  // Ekran Yüklenince
  onScreenLoad(screenId) {
    switch(screenId) {
      case 'scr-menu':
        this.renderMenu();
        break;
      case 'scr-map':
        this.renderMap();
        break;
      case 'scr-profile':
        this.renderProfile();
        break;
      case 'scr-leaderboard':
        this.renderLeaderboard();
        break;
      case 'scr-users':
        this.renderUserList();
        break;
    }
  },
  
  // Menü Render
  renderMenu() {
    const user = Auth.currentUser;
    if (!user) return;
    
    this.updateText('menu-name', user.name);
    this.updateAttr('menu-avatar', 'src', user.avatar);
  },
  
  // Harita Render
  renderMap() {
    const levels = GameEngine.getLevels();
    const container = document.getElementById('level-list');
    
    container.innerHTML = '';
    
    levels.forEach(lvl => {
      const node = document.createElement('div');
      node.className = 'level-node';
      
      if (lvl.isCompleted) node.classList.add('lvl-done');
      else if (lvl.isLocked) node.classList.add('lvl-locked');
      else node.classList.add('lvl-active');
      
      node.innerHTML = `
        <div class="level-num">${lvl.level}</div>
        <div class="level-info">${lvl.questions.length} Soru</div>
      `;
      
      if (!lvl.isLocked) {
        node.onclick = () => GameEngine.startLevel(lvl.level);
      }
      
      container.appendChild(node);
    });
  },
  
  // Profil Render
  renderProfile() {
    const user = Auth.currentUser;
    if (!user) return;
    
    this.updateText('prof-name', user.name);
    this.updateText('prof-score', user.score);
    this.updateText('prof-lvl', user.completedLevels.length);
    
    // İstatistikler
    if (user.stats) {
      const accuracy = user.stats.totalQuestions > 0 
        ? Math.round((user.stats.correctAnswers / user.stats.totalQuestions) * 100)
        : 0;
      
      this.updateText('prof-accuracy', accuracy + '%');
      this.updateText('prof-total-q', user.stats.totalQuestions);
    }
    
    // Avatar Grid
    this.renderAvatarGrid();
    
    // Achievements
    this.renderAchievements();
  },
  
  // Avatar Grid
  renderAvatarGrid() {
    const user = Auth.currentUser;
    const container = document.getElementById('avatar-list');
    
    container.innerHTML = '';
    
    CONFIG.DEFAULTS.avatars.forEach(src => {
      const img = document.createElement('img');
      img.src = src;
      img.className = 'avatar-item';
      
      if (user.avatar === src) {
        img.classList.add('active');
      }
      
      img.onclick = () => {
        Auth.updateProfile({ avatar: src });
        this.renderAvatarGrid();
        this.renderMenu();
      };
      
      container.appendChild(img);
    });
  },
  
  // Achievements Render
  renderAchievements() {
    const user = Auth.currentUser;
    const container = document.getElementById('achievements-list');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    CONFIG.ACHIEVEMENTS.forEach(ach => {
      const unlocked = user.achievements?.includes(ach.id) || false;
      
      const div = document.createElement('div');
      div.className = `achievement-item ${unlocked ? 'unlocked' : 'locked'}`;
      div.innerHTML = `
        <div class="ach-icon">${ach.icon}</div>
        <div class="ach-details">
          <div class="ach-name">${ach.name}</div>
          <div class="ach-desc">${ach.desc}</div>
          <div class="ach-points">+${ach.points} puan</div>
        </div>
      `;
      
      container.appendChild(div);
    });
  },
  
  // Liderlik Tablosu
  renderLeaderboard() {
    const leaders = Storage.getLeaderboard();
    const container = document.getElementById('leaderboard-list');
    
    container.innerHTML = '';
    
    if (leaders.length === 0) {
      container.innerHTML = '<p>Henüz lider yok!</p>';
      return;
    }
    
    leaders.forEach((user, index) => {
      const div = document.createElement('div');
      div.className = 'leader-item';
      
      let medal = '';
      if (index === 0) medal = '🥇';
      else if (index === 1) medal = '🥈';
      else if (index === 2) medal = '🥉';
      
      div.innerHTML = `
        <div class="leader-rank">${medal || (index + 1)}</div>
        <img src="${user.avatar}" class="leader-avatar">
        <div class="leader-info">
          <div class="leader-name">${user.name}</div>
          <div class="leader-stats">${user.score} puan • ${user.levels} level</div>
        </div>
      `;
      
      container.appendChild(div);
    });
  },
  
  // Kullanıcı Listesi
  renderUserList() {
    const users = Auth.getAllUsers();
    const container = document.getElementById('users-list');
    
    container.innerHTML = '';
    
    users.forEach(user => {
      const div = document.createElement('div');
      div.className = 'user-item';
      
      const isCurrent = Auth.currentUser?.id === user.id;
      
      div.innerHTML = `
        <img src="${user.avatar}" class="user-avatar">
        <div class="user-info">
          <div class="user-name">${user.name} ${isCurrent ? '(Aktif)' : ''}</div>
          <div class="user-stats">${user.score} puan</div>
        </div>
        <div class="user-actions">
          ${!isCurrent ? `<button onclick="UI.switchToUser('${user.id}')" class="btn-sm">Geçiş Yap</button>` : ''}
          <button onclick="UI.deleteUser('${user.id}')" class="btn-sm btn-danger">Sil</button>
        </div>
      `;
      
      container.appendChild(div);
    });
    
    // Yeni kullanıcı butonu
    const addBtn = document.createElement('button');
    addBtn.className = 'btn-main';
    addBtn.textContent = '+ Yeni Kullanıcı Ekle';
    addBtn.onclick = () => this.showAddUserModal();
    
    container.appendChild(addBtn);
  },
  
  // Kullanıcıya Geç
  switchToUser(userId) {
    try {
      Auth.switchUser(userId);
      this.navigate('scr-menu');
      Muavin.say(`Hoş geldin ${Auth.currentUser.name}!`);
    } catch (e) {
      alert(e.message);
    }
  },
  
  // Kullanıcı Sil
  deleteUser(userId) {
    if (!confirm('Bu kullanıcıyı silmek istediğinden emin misin?')) return;
    
    Auth.deleteAccount(userId);
    this.renderUserList();
  },
  
  // Yeni Kullanıcı Modal
  showAddUserModal() {
    const name = prompt('Yeni kullanıcı adı:');
    if (!name || name.length < 3) {
      alert('İsim en az 3 karakter olmalı!');
      return;
    }
    
    try {
      Auth.login(name);
      this.navigate('scr-menu');
    } catch (e) {
      alert(e.message);
    }
  },
  
  // Achievement Bildirimi
  showAchievement(achievement) {
    const div = document.createElement('div');
    div.className = 'achievement-notification';
    div.innerHTML = `
      <div class="notif-icon">${achievement.icon}</div>
      <div class="notif-content">
        <div class="notif-title">Başarı Kazanıldı!</div>
        <div class="notif-name">${achievement.name}</div>
        <div class="notif-points">+${achievement.points} puan</div>
      </div>
    `;
    
    document.body.appendChild(div);
    
    setTimeout(() => div.classList.add('show'), 100);
    setTimeout(() => {
      div.classList.remove('show');
      setTimeout(() => div.remove(), 300);
    }, 4000);
  },
  
  // Yardımcı Fonksiyonlar
  updateText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  },
  
  updateAttr(id, attr, value) {
    const el = document.getElementById(id);
    if (el) el.setAttribute(attr, value);
  },
  
  show(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = '';
  },
  
  hide(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  },
  
  // Login Handler
  handleLogin() {
    const input = document.getElementById('inp-name');
    const name = input.value.trim();
    
    if (!name) {
      Muavin.say("İsmini yazmayı unuttun!");
      return;
    }
    
    try {
      Auth.login(name);
      this.navigate('scr-menu');
      Muavin.say(`Merhaba ${name}! Hazır mısın?`);
    } catch (e) {
      alert(e.message);
    }
  }
};