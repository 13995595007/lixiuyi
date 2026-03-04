/**
 * 休一成长小助手 - 主应用逻辑
 * 处理UI交互、动画和视图更新
 */

/**
 * 主应用
 * @namespace App
 */
const App = {
  /** 当前显示的标签页ID */
  currentTab: 'today',

  /** 彩带颜色配置 */
  confettiColors: [
    '#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1',
    '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8',
    '#F7DC6F', '#BB8FCE', '#85C1E9', '#F8B500'
  ],

  // =====================================
  // 初始化
  // =====================================

  /**
   * 初始化应用
   * @returns {void}
   */
  init() {
    this.bindEvents();
    this.updateUI();
    this.checkFirstOpen();
    this.checkPendingUnlocks();
    this.addPageAnimations();
    this.updateLevelBadge();
    this.checkWeeklyReset();
  },

  /**
   * 添加页面载入动画
   * @returns {void}
   */
  addPageAnimations() {
    document.addEventListener('DOMContentLoaded', () => {
      const header = document.querySelector('.header');
      const tabNav = document.querySelector('.tab-nav');
      const mainContent = document.querySelector('.main-content');
      const goalBanner = document.getElementById('goal-banner');

      if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-30px)';
      }
      if (tabNav) {
        tabNav.style.opacity = '0';
        tabNav.style.transform = 'translateY(20px)';
      }
      if (mainContent) {
        mainContent.style.opacity = '0';
      }

      setTimeout(() => {
        if (header) {
          header.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
          header.style.opacity = '1';
          header.style.transform = 'translateY(0)';
        }
      }, 100);

      setTimeout(() => {
        if (tabNav) {
          tabNav.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
          tabNav.style.opacity = '1';
          tabNav.style.transform = 'translateY(0)';
        }
      }, 250);

      setTimeout(() => {
        if (mainContent) {
          mainContent.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
          mainContent.style.opacity = '1';
        }
        if (goalBanner) {
          goalBanner.style.opacity = '0';
          goalBanner.style.transform = 'translateY(-10px)';
        }
      }, 400);

      setTimeout(() => {
        if (goalBanner) {
          goalBanner.style.transition = 'all 0.5s ease';
          goalBanner.style.opacity = '1';
          goalBanner.style.transform = 'translateY(0)';
        }
      }, 600);
    });
  },

  /**
   * 绑定所有事件
   * @returns {void}
   */
  bindEvents() {
    // 标签切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetBtn = e.target.closest('.tab-btn');
        if (targetBtn) this.switchTab(targetBtn);
      });
    });

    // 刷新按钮
    document.getElementById('btn-refresh')?.addEventListener('click', () => {
      this.updateUI();
      this.showToast('已刷新');
    });
  },

  /**
   * 检查是否是今日首次打开
   * @returns {void}
   */
  checkFirstOpen() {
    if (Storage.isFirstOpenToday()) {
      Storage.recordLogin();
      setTimeout(() => {
        this.showWelcomeAnimation();
      }, 500);
    }
  },

  /**
   * 显示欢迎动画
   * @returns {void}
   */
  showWelcomeAnimation() {
    const greeting = document.getElementById('greeting-text');
    const hour = new Date().getHours();

    let greetingText = '';
    if (hour >= 5 && hour < 12) {
      greetingText = '早上好，' + Storage.getKidInfo().name + '！';
    } else if (hour >= 12 && hour < 18) {
      greetingText = '下午好，' + Storage.getKidInfo().name + '！';
    } else {
      greetingText = '晚上好，' + Storage.getKidInfo().name + '！';
    }

    if (greeting) {
      greeting.textContent = greetingText;
      greeting.style.transform = 'scale(1.2)';
      greeting.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
      setTimeout(() => {
        greeting.style.transform = 'scale(1)';
      }, 300);
    }
  },

  // =====================================
  // 标签页
  // =====================================

  /**
   * 切换标签页
   * @param {HTMLElement} btn - 点击的标签按钮
   * @returns {void}
   */
  switchTab(btn) {
    const tabId = btn.dataset.tab;

    // 更新按钮状态
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // 更新内容显示
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(`${tabId}-tab`)?.classList.add('active');

    this.currentTab = tabId;

    // 刷新对应内容
    if (tabId === 'today') {
      this.renderTodayTasks();
    } else if (tabId === 'bonus') {
      this.renderBonusTasks();
    } else if (tabId === 'levels') {
      this.renderLevels();
    } else if (tabId === 'achievements') {
      this.renderAchievements();
    } else if (tabId === 'report') {
      this.renderReport();
    } else if (tabId === 'settings') {
      this.renderSettings();
    }
  },

  // =====================================
  // UI 更新
  // =====================================

  /**
   * 更新所有UI
   * @returns {void}
   */
  updateUI() {
    this.updateStarCount();
    this.updateProgressRing();
    this.updateLevelBadge();
    this.renderGoalBanner();
    this.renderTodayTasks();
  },

  /**
   * 更新星星计数显示
   * @returns {void}
   */
  updateStarCount() {
    const starCountEl = document.getElementById('star-count');
    const todayStarsEl = document.getElementById('today-stars');

    if (starCountEl) starCountEl.textContent = Storage.getStarCount();
    if (todayStarsEl) todayStarsEl.textContent = Storage.getTodayStars();
  },

  /**
   * 更新进度环
   * @returns {void}
   */
  updateProgressRing() {
    const ring = document.getElementById('progress-ring');
    const percentage = Tasks.getCompletionPercentage();
    if (ring) {
      const circumference = CONSTANTS.CIRCLE_CIRCUMFERENCE;
      const offset = circumference - (percentage / 100) * circumference;
      ring.style.strokeDashoffset = offset;
    }

    // 更新进度文字
    const progressText = document.getElementById('progress-text');
    if (progressText) {
      progressText.textContent = `${percentage}%`;
    }
  },

  /**
   * 更新关卡徽章
   * @returns {void}
   */
  updateLevelBadge() {
    const levelInfo = Rewards.getLevelDisplayName();
    const levelIcon = document.getElementById('level-icon');
    const levelName = document.getElementById('level-name');

    if (levelIcon) levelIcon.textContent = levelInfo.icon;
    if (levelName) levelName.textContent = levelInfo.name;
  },

  /**
   * 检查每周是否需要清零
   * @returns {void}
   */
  checkWeeklyReset() {
    if (Storage.checkWeeklyReset()) {
      this.showToast('新的一周开始，任务已重置！');
    }
  },

  /**
   * 渲染激励目标横幅（基于周总分）
   * @returns {void}
   */
  renderGoalBanner() {
    const banner = document.getElementById('goal-banner');
    if (!banner) return;

    // 使用周总分判断关卡
    const weeklyStars = Storage.getWeeklyTotal();
    const levels = Rewards.getAllLevels();
    const currentLevel = levels.find(l => l.current) || levels[0];
    const nextLevel = levels.find(l => l.requiredWeeklyStars > weeklyStars) || levels[levels.length - 1];

    if (nextLevel && nextLevel.id > currentLevel.id) {
      const progress = Math.min(100, Math.round((weeklyStars - currentLevel.requiredWeeklyStars) / (nextLevel.requiredWeeklyStars - currentLevel.requiredWeeklyStars) * 100));
      const starsNeeded = nextLevel.requiredWeeklyStars - weeklyStars;

      banner.innerHTML = `
        <div class="goal-content">
          <div class="goal-icon">🎯</div>
          <div class="goal-info">
            <div class="goal-label">本周目标（还需 ${starsNeeded} 星）</div>
            <div class="goal-reward">${nextLevel.rewardIcon || '🎁'} ${nextLevel.reward}</div>
            <div class="goal-progress">
              <div class="goal-progress-bar">
                <div class="goal-progress-fill" style="width: ${progress}%"></div>
              </div>
              <div class="goal-progress-text">
                <span id="current-stars">${weeklyStars}</span> / <span id="target-stars">${nextLevel.requiredWeeklyStars}</span> ⭐
              </div>
            </div>
          </div>
          <div class="goal-next">
            <span class="goal-next-icon">👉</span>
          </div>
        </div>
      `;
      banner.style.display = 'block';
    } else {
      banner.innerHTML = `
        <div class="goal-content">
          <div class="goal-icon">🏆</div>
          <div class="goal-info">
            <div class="goal-label">太厉害了！</div>
            <div class="goal-reward">本周目标已达成！</div>
            <div class="goal-progress">
              <div class="goal-progress-bar">
                <div class="goal-progress-fill" style="width: 100%"></div>
              </div>
              <div class="goal-progress-text">
                本周 ${weeklyStars} ⭐
              </div>
            </div>
          </div>
        </div>
      `;
    }
  },

  // =====================================
  // 任务渲染
  // =====================================

  /**
   * 渲染今日任务（按时间段分组）
   * @returns {void}
   */
  renderTodayTasks() {
    const container = document.getElementById('today-tasks-container');
    if (!container) return;

    const data = Tasks.getSimplifiedTasks();

    container.innerHTML = data.groups.map(group => {
      const completedCount = group.progress?.completed || 0;
      const totalCount = group.tasks.length;
      const isAllDone = completedCount === totalCount;

      return `
        <div class="task-group ${isAllDone ? 'all-done' : ''}">
          <div class="group-header" onclick="App.toggleGroup('${group.key}')">
            <div class="group-icon">${group.icon}</div>
            <div class="group-info">
              <div class="group-name">${group.name}</div>
              <div class="group-progress">
                <span>${completedCount}/${totalCount} 完成</span>
                <div class="mini-progress-bar">
                  <div class="mini-progress-fill" style="width: ${group.progress?.percentage || 0}%"></div>
                </div>
              </div>
            </div>
            <div class="group-status ${isAllDone ? 'done' : ''}">
              ${isAllDone ? '✓' : ''}
            </div>
          </div>
          <div class="group-tasks" id="group-${group.key}">
            ${group.tasks.map(task => this.createTaskCard(task, group.key)).join('')}
          </div>
        </div>
      `;
    }).join('');

    // 绑定事件
    container.querySelectorAll('.btn-complete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const taskId = btn.dataset.taskId;
        const groupKey = btn.dataset.group;
        this.completeTask(groupKey, taskId);
      });
    });
  },

  /**
   * 切换任务组展开/收起
   * @param {string} groupKey - 任务组key
   * @returns {void}
   */
  toggleGroup(groupKey) {
    const container = document.getElementById('today-tasks-container');
    const groups = container?.querySelectorAll('.task-group');
    groups?.forEach(group => {
      const tasks = group.querySelector(`#group-${groupKey}`);
      if (tasks) {
        group.classList.toggle('collapsed');
      }
    });
  },

  /**
   * 创建任务卡片HTML
   * @param {Object} task - 任务对象
   * @param {string} groupKey - 任务组key
   * @returns {string} HTML 字符串
   */
  createTaskCard(task, groupKey) {
    const completedClass = task.completed ? 'completed' : '';
    const skippedClass = task.skipped ? 'skipped' : '';
return `  <div class="task-card ${completedClass} ${skippedClass}" onclick="App.showTaskDetail('${groupKey}', '${task.id}')">
        <div class="task-icon">${task.icon}</div>
        <div class="task-content">
          <div class="task-name">${task.name}</div>
          <div class="task-desc">${task.description}</div>
          ${task.timeTip ? `<div class="task-tip">💡 ${task.timeTip}</div>` : ''}
        </div>
        <div class="task-reward-badge">
          <span class="star">⭐</span>
          <span class="amount">${task.reward}</span>
        </div>
        ${!task.completed && !task.skipped ? `
  <button class="btn-complete" data-task-id="${task.id}" data-group="${groupKey}" onclick="event.stopPropagation()">
  ✓
  </button>
  <button class="btn-skip" data-task-id="${task.id}" data-group="${groupKey}" onclick="event.stopPropagation(); App.skipTask('${groupKey}', '${task.id}')">
  ✗
  </button>
  ` : ''}
  ${task.skipped ? '<span class="skipped-badge">未完成</span>' : ''}
  </div>
  `;
  },

  // =====================================
  // 任务完成
  // =====================================

  /**
   * 完成单个任务
   * @param {string} groupKey - 任务组key
   * @param {string} taskId - 任务ID
   * @returns {void}
   */
  completeTask(groupKey, taskId) {
    const result = Tasks.completeTask(groupKey, taskId);

    if (result.success) {
      this.updateUI();
      this.renderGoalBanner();
      this.playStarAnimation(result.reward);

      // 检查是否有解锁
      setTimeout(() => {
        this.checkPendingUnlocks();
      }, 500);
    } else {
      this.showToast(result.message);
    }
  },


  /**
   * 跳过单个任务
   * @param {string} groupKey - 任务组key
   * @param {string} taskId - 任务ID
   * @returns {void}
   */
  skipTask(groupKey, taskId) {
    const result = Tasks.skipTask(groupKey, taskId);
    if (result.success) {
      this.updateUI();
      this.renderGoalBanner();
      this.showToast(result.message);
    } else {
      this.showToast(result.message);
    }
  },

  /**
   * 确认跳过任务（从弹窗）
   * @param {string} groupKey - 任务组key
   * @param {string} taskId - 任务ID
   * @returns {void}
   */
  confirmSkipTask(groupKey, taskId) {
    const result = Tasks.skipTask(groupKey, taskId);
    if (result.success) {
      this.closeModal();
      this.updateUI();
      this.renderGoalBanner();
      this.showToast(result.message);
    } else {
      this.showToast(result.message);
    }
  },

  /**
   * 显示任务详情弹窗
   * @param {string} groupKey - 任务组key
   * @param {string} taskId - 任务ID
   * @returns {void}
   */
  showTaskDetail(groupKey, taskId) {
    const task = TaskGroups.getTask(groupKey, taskId);
    if (!task) return;

    const modal = document.getElementById('modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');

    title.textContent = '完成任务';
    body.innerHTML = `
      <div class="task-detail-modal">
        <div class="task-detail-icon">${task.icon}</div>
        <div class="task-detail-title">${task.name}</div>
        <div class="task-detail-desc">${task.description}</div>
        ${task.timeTip ? `<div class="task-detail-tip">💡 ${task.timeTip}</div>` : ''}
        <div class="task-detail-reward">
          <span class="star">⭐</span>
          <span class="amount">+${task.reward} 星星</span>
        </div>
        <div class="task-detail-actions">
          <button class="btn-cancel" onclick="App.closeModal()">取消</button>
 <button class="btn-confirm-task" onclick="App.confirmCompleteTask('${groupKey}', '${taskId}')">
  ✓ 完成
 </button>
 <button class="btn-skip-task" onclick="App.confirmSkipTask('${groupKey}', '${taskId}')">
  ✗ 跳过
 </button>
        </div>
      </div>
    `;

    this.openModal();
  },

  /**
   * 确认完成任务（从弹窗）
   * @param {string} groupKey - 任务组key
   * @param {string} taskId - 任务ID
   * @returns {void}
   */
  confirmCompleteTask(groupKey, taskId) {
    const result = Tasks.completeTask(groupKey, taskId);

    if (result.success) {
      this.closeModal();
      this.updateUI();
      this.renderGoalBanner();
      this.playStarAnimation(result.reward);

      setTimeout(() => {
        this.checkPendingUnlocks();
      }, 500);
    } else {
      this.showToast(result.message);
    }
  },

  // =====================================
  // 加分任务
  // =====================================

  /**
   * 渲染加分任务
   * @returns {void}
   */
  renderBonusTasks() {
    const container = document.getElementById('bonus-tasks-container');
    if (!container) return;

    const bonusTasks = Tasks.getBonusTasksWithStatus();

    container.innerHTML = `
      <div class="bonus-section">
        <div class="bonus-header">
          <div class="bonus-icon">🎖️</div>
          <div class="bonus-title">特别加分</div>
          <div class="bonus-desc">完成额外任务，获取更多星星！</div>
        </div>
        <div class="bonus-grid">
          ${bonusTasks.map(task => this.createBonusCard(task)).join('')}
        </div>
      </div>
    `;

    // 绑定事件
    container.querySelectorAll('.btn-complete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const taskId = btn.dataset.taskId;
        this.completeBonusTask(taskId);
      });
    });
  },

  /**
   * 创建加分任务卡片HTML
   * @param {Object} task - 任务对象
   * @returns {string} HTML 字符串
   */
  createBonusCard(task) {
    const canDoMore = task.completedCount < task.maxPerDay;
    const remaining = task.maxPerDay - task.completedCount;

    return `
      <div class="bonus-card ${!canDoMore ? 'completed' : ''}">
        <div class="bonus-card-icon">${task.icon}</div>
        <div class="bonus-card-content">
          <div class="bonus-card-name">${task.name}</div>
          <div class="bonus-card-desc">${task.description}</div>
          <div class="bonus-card-meta">
            <span class="reward">⭐ +${task.reward}</span>
            <span class="limit">今日 ${remaining}/${task.maxPerDay} 次</span>
          </div>
        </div>
        ${canDoMore ? `
          <button class="btn-complete bonus-btn" data-task-id="${task.id}">
            +${task.reward}
          </button>
        ` : `
          <div class="completed-badge">已完成</div>
        `}
      </div>
    `;
  },

  /**
   * 完成加分任务
   * @param {string} taskId - 任务ID
   * @returns {void}
   */
  completeBonusTask(taskId) {
    const result = Tasks.completeTask('bonus', taskId);

    if (result.success) {
      this.updateUI();
      this.renderGoalBanner();
      this.renderBonusTasks();

      setTimeout(() => {
        this.checkPendingUnlocks();
      }, 500);
    } else {
      this.showToast(result.message);
    }
  },

  // =====================================
  // 关卡和成就
  // =====================================

  /**
   * 渲染关卡页面
   * @returns {void}
   */
  renderLevels() {
    const container = document.getElementById('levels-container');
    if (!container) return;

    const levels = Rewards.getAllLevels();
    const currentLevelInfo = Rewards.getLevelDisplayName();
    const weeklyTotal = Storage.getWeeklyTotal();

    container.innerHTML = `
      <div class="levels-section">
        <div class="current-level-card" style="background: linear-gradient(135deg, ${currentLevelInfo.color}22, ${currentLevelInfo.color}44)">
          <div class="current-level-icon">${currentLevelInfo.icon}</div>
          <div class="current-level-info">
            <div class="current-level-name">${currentLevelInfo.name}</div>
            <div class="current-level-desc">${currentLevelInfo.description}</div>
          </div>
        </div>
        <div class="levels-progress-section">
          <div class="progress-header">
            <span>本周成长进度</span>
            <span class="progress-stars">${weeklyTotal}⭐</span>
          </div>
          <div class="progress-bar-large">
            <div class="progress-fill-large" style="width: ${Rewards.getLevelProgressPercentage()}%"></div>
          </div>
        </div>
        <div class="levels-list">
          ${levels.map(level => this.createLevelCard(level)).join('')}
        </div>
      </div>
    `;
  },

  /**
   * 创建关卡卡片HTML
   * @param {Object} level - 关卡对象
   * @returns {string} HTML 字符串
   */
  createLevelCard(level) {
    const statusClass = level.unlocked ? (level.current ? 'current' : 'unlocked') : 'locked';

    return `
      <div class="level-card ${statusClass}">
        <div class="level-icon" style="background: ${level.unlocked ? level.color : '#E0E0E0'}">
          ${level.current ? '<span class="pulse-ring"></span>' : ''}
          ${level.icon}
        </div>
        <div class="level-info">
          <div class="level-name">${level.name}</div>
          <div class="level-reward">${level.rewardIcon || '🎁'} ${level.reward}</div>
          ${!level.unlocked ? `<div class="level-need">还需 ${level.starsNeeded} 颗星</div>` : ''}
        </div>
        <div class="level-status">
          ${level.current ? '⭐' : level.unlocked ? '✓' : '🔒'}
        </div>
      </div>
    `;
  },

  /**
   * 渲染成就页面
   * @returns {void}
   */
  renderAchievements() {
    const container = document.getElementById('achievements-container');
    if (!container) return;

    const achievements = Rewards.getAllAchievements();
    const unlocked = achievements.filter(a => a.unlocked);
    const locked = achievements.filter(a => !a.unlocked);

    container.innerHTML = `
      <div class="achievements-section">
        <div class="achievements-header">
          <div class="achievements-count">
            <span class="count-icon">🏆</span>
            <span class="count-num">${unlocked.length}</span>
            <span class="count-total">/${achievements.length}</span>
          </div>
          <div class="achievements-title">成就收集</div>
        </div>

        ${unlocked.length > 0 ? `
          <div class="achievement-group">
            <div class="group-title">已解锁 (${unlocked.length})</div>
            <div class="achievements-grid">
              ${unlocked.map(a => this.createAchievementCard(a, true)).join('')}
            </div>
          </div>
        ` : ''}

        ${locked.length > 0 ? `
          <div class="achievement-group">
            <div class="group-title">待解锁 (${locked.length})</div>
            <div class="achievements-grid">
              ${locked.map(a => this.createAchievementCard(a, false)).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  },

  /**
   * 创建成就卡片HTML
   * @param {Object} achievement - 成就对象
   * @param {boolean} isUnlocked - 是否已解锁
   * @returns {string} HTML 字符串
   */
  createAchievementCard(achievement, isUnlocked) {
    return `
      <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
        <div class="achievement-icon">${achievement.icon}</div>
        <div class="achievement-name">${achievement.name}</div>
        <div class="achievement-desc">${achievement.description}</div>
        <div class="achievement-progress">
          ${isUnlocked ? '已解锁' : `${achievement.progress}%`}
        </div>
      </div>
    `;
  },

  // =====================================
  // 报告
  // =====================================

  /**
   * 渲染报告页面
   * @returns {void}
   */
  renderReport() {
    const container = document.getElementById('report-container');
    if (!container) return;

    const report = Rewards.generateWeeklyReport();

    container.innerHTML = `
      <div class="report-section">
        <div class="report-header">
          <div class="mascot">🌟</div>
          <div class="report-title">本周成长报告</div>
        </div>

        <div class="report-stats">
          <div class="stat-card">
            <div class="stat-icon">⭐</div>
            <div class="stat-value">${report.totalStars}</div>
            <div class="stat-label">本周星星</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📅</div>
            <div class="stat-value">${report.daysWithTasks}</div>
            <div class="stat-label">完成任务天数</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🏆</div>
            <div class="stat-value">${report.currentLevel}</div>
            <div class="stat-label">当前关卡</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🎖️</div>
            <div class="stat-value">${report.totalAchievements}</div>
            <div class="stat-label">获得成就</div>
          </div>
        </div>

        ${report.bestDay.stars > 0 ? `
          <div class="best-day-card">
            <div class="best-day-icon">🌟</div>
            <div class="best-day-info">
              <div class="best-day-title">最佳表现日</div>
              <div class="best-day">${report.bestDay.day} - ${report.bestDay.stars}⭐</div>
            </div>
          </div>
        ` : ''}

        <div class="weekly-chart">
          <div class="chart-title">每日星星</div>
          <div class="chart-bars">
            ${report.chartData.map((day, i) => {
              const maxStars = Math.max(...report.chartData.map(d => d.stars), 1);
              const height = Math.max((day.stars / maxStars) * 100, 10);
              const isToday = day.date === Storage.getTodayDate();

              return `
                <div class="chart-bar-item ${isToday ? 'today' : ''}">
                  <div class="bar-container" style="height: 120px">
                    <div class="bar-fill" style="height: ${height}%"></div>
                    <div class="bar-value">${day.stars}</div>
                  </div>
                  <div class="bar-label">${day.day}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <button class="btn-share-report" onclick="App.generateReport()">
          📤 生成分享报告
        </button>
      </div>
    `;
  },

  /**
   * 生成文字报告
   * @returns {void}
   */
  generateReport() {
    const report = Rewards.generateWeeklyReport();
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay() + 1);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    const formatDate = (d) => `${d.getMonth() + 1}月${d.getDate()}日`;

    const reportText = `
🌟 休一成长报告 📅 ${formatDate(weekStart)}-${formatDate(weekEnd)}

⭐ 本周获得星星: ${report.totalStars}
📅 完成任务天数: ${report.daysWithTasks}/7天
🏆 当前关卡: ${report.currentLevelInfo?.icon || '🌱'} ${report.currentLevelInfo?.name || '萌芽新星'}
🎖️ 获得成就: ${report.totalAchievements} 个
${report.bestDay.stars > 0 ? `🌟 最佳表现日: ${report.bestDay.day} (${report.bestDay.stars}⭐)` : ''}

继续加油！💪
    `.trim();

    if (navigator.clipboard) {
      navigator.clipboard.writeText(reportText).then(() => {
        this.showToast('报告已复制到剪贴板！');
      }).catch(() => {
        this.showReportModal(reportText);
      });
    } else {
      this.showReportModal(reportText);
    }
  },

  /**
   * 显示报告弹窗
   * @param {string} text - 报告内容
   * @returns {void}
   */
  showReportModal(text) {
    const modal = document.getElementById('modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');

    title.textContent = '成长报告';
    body.innerHTML = `
      <div class="report-modal-content">
        <textarea readonly>${text}</textarea>
        <button class="btn-submit" onclick="navigator.clipboard.writeText(this.previousElementSibling.value).then(() => { App.showToast('复制成功！'); App.closeModal(); })">
          📋 复制报告
        </button>
      </div>
    `;

    this.openModal();
  },

  // =====================================
  // 解锁通知
  // =====================================

  /**
   * 检查待显示的解锁通知
   * @returns {void}
   */
  checkPendingUnlocks() {
    const unlock = Rewards.getPendingUnlock();
    if (unlock) {
      setTimeout(() => {
        this.showUnlockModal(unlock);
      }, 800);
    }
  },

  /**
   * 显示解锁弹窗
   * @param {Object} unlock - 解锁对象 { type, data }
   * @returns {void}
   */
  showUnlockModal(unlock) {
    if (unlock.type === 'achievement') {
      this.showAchievementUnlock(unlock.data);
    } else if (unlock.type === 'level') {
      this.showLevelUnlock(unlock.data);
    }
  },

  /**
   * 显示成就解锁
   * @param {Object} achievement - 成就对象
   * @returns {void}
   */
  showAchievementUnlock(achievement) {
    const modal = document.getElementById('modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');

    title.textContent = '🎉 新成就解锁！';
    body.innerHTML = `
      <div class="unlock-modal">
        <div class="unlock-icon">${achievement.icon}</div>
        <div class="unlock-title">${achievement.name}</div>
        <div class="unlock-desc">${achievement.unlockedMessage}</div>
        <button class="btn-submit" onclick="App.closeModal(); App.playCelebrationAnimation();" style="margin-top: 20px;">
          太棒了！🎉
        </button>
      </div>
    `;

    this.openModal();
    this.playCelebrationAnimation();
  },

  /**
   * 显示关卡解锁
   * @param {Object} level - 关卡对象
   * @returns {void}
   */
  showLevelUnlock(level) {
    const modal = document.getElementById('modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');

    title.textContent = '🎉 新关卡解锁！';
    body.innerHTML = `
      <div class="unlock-modal">
        <div class="unlock-icon">${level.icon}</div>
        <div class="unlock-title">${level.name}</div>
        <div class="unlock-desc">${level.unlockedMessage}</div>
        <div class="unlock-reward">
          <span>🎁 奖励: ${level.reward}</span>
        </div>
        <button class="btn-submit" onclick="App.closeModal(); App.playCelebrationAnimation();" style="margin-top: 20px;">
          前进！🚀
        </button>
      </div>
    `;

    this.openModal();
    this.playCelebrationAnimation();
  },

  // =====================================
  // 动画
  // =====================================

  /**
   * 星星飞入动画
   * @param {number} count - 星星数量
   * @returns {void}
   */
  playStarAnimation(count) {
    const starDisplay = document.querySelector('.star-display');
    if (!starDisplay) return;

    const rect = starDisplay.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const star = document.createElement('div');
        star.className = 'star-flying';
        star.textContent = '⭐';
        star.style.left = `${startX}px`;
        star.style.top = `${startY}px`;
        star.style.transform = `rotate(${Math.random() * 60 - 30}deg)`;
        document.body.appendChild(star);

        setTimeout(() => star.remove(), 1000);
      }, i * 120);
    }

    // 更新星星计数
    this.animateStarCount(Storage.getStarCount() - count, Storage.getStarCount());
  },

  /**
   * 星星计数增加动画
   * @param {number} from - 起始值
   * @param {number} to - 结束值
   * @returns {void}
   */
  animateStarCount(from, to) {
    const starCountEl = document.getElementById('star-count');
    if (!starCountEl) return;

    const diff = to - from;
    const duration = 600;
    const steps = 20;
    const increment = diff / steps;
    let current = from;
    let step = 0;

    const animate = () => {
      step++;
      current = from + increment * step;
      starCountEl.textContent = Math.round(current);

      if (step < steps) {
        requestAnimationFrame(animate);
      } else {
        starCountEl.textContent = to;
      }
    };

    animate();
  },

  /**
   * 庆祝动画
   * @returns {void}
   */
  playCelebrationAnimation() {
    for (let i = 0; i < 60; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.backgroundColor = this.confettiColors[Math.floor(Math.random() * this.confettiColors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        confetti.style.width = `${8 + Math.random() * 10}px`;
        confetti.style.height = confetti.style.width;
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 3000);
      }, i * 40);
    }
  },

  // =====================================
  // 弹窗
  // =====================================

  /**
   * 打开弹窗
   * @returns {void}
   */
  openModal() {
    document.getElementById('modal-overlay')?.classList.add('active');
  },

  /**
   * 关闭弹窗
   * @returns {void}
   */
  closeModal() {
    document.getElementById('modal-overlay')?.classList.remove('active');
  },

  // =====================================
  // 设置
  // =====================================

  /**
   * 渲染设置页面
   * @returns {void}
   */
  renderSettings() {
    const container = document.getElementById('settings-container');
    if (!container) return;

    const kidInfo = Storage.getKidInfo();
    const totalStars = Storage.getStarCount();
    const achievements = Storage.getUnlockedAchievements().length;
    const levels = Storage.getUnlockedLevels().length;
    const customConfig = Storage.load('xiuyi_customConfig', {});

    container.innerHTML = `
      <div class="settings-section">
        <div class="settings-header">
          <div class="mascot">👦</div>
          <div class="settings-title">小朋友信息</div>
        </div>

        <div class="kid-info-card">
          <div class="info-item">
            <label>姓名</label>
            <input type="text" id="kid-name" value="${kidInfo.name}" placeholder="请输入姓名">
          </div>
          <div class="info-item">
            <label>学校</label>
            <input type="text" id="kid-school" value="${kidInfo.school}" placeholder="请输入学校">
          </div>
          <div class="info-item">
            <label>年级</label>
            <input type="text" id="kid-grade" value="${kidInfo.grade}" placeholder="请输入年级">
          </div>
          <button class="btn-save" onclick="App.saveKidInfo()">保存信息</button>
        </div>

        <div class="settings-stats">
          <div class="stat-card">
            <div class="stat-icon">⭐</div>
            <div class="stat-value">${totalStars}</div>
            <div class="stat-label">累计星星</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🏆</div>
            <div class="stat-value">${levels}/9</div>
            <div class="stat-label">解锁关卡</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🎖️</div>
            <div class="stat-value">${achievements}</div>
            <div class="stat-label">获得成就</div>
          </div>
        </div>

        <!-- 自定义任务设置 -->
        <div class="edit-section">
          <div class="edit-section-title">📝 自定义任务</div>
          ${this.renderCustomTaskEdit()}
        </div>

        <!-- 自定义关卡奖励 -->
        <div class="edit-section">
          <div class="edit-section-title">🎁 自定义关卡奖励</div>
          ${this.renderLevelRewardEdit()}
        </div>

        <div class="danger-zone">
          <div class="danger-title">⚠️ 数据管理</div>
          <div class="danger-actions">
            <button class="btn-danger" onclick="App.confirmResetToday()">重置今日任务</button>
            <button class="btn-danger" onclick="App.confirmResetWeekly()">重置每周数据</button>
            <button class="btn-danger" onclick="App.confirmClearAll()">清空所有数据</button>
          </div>
        </div>
      </div>
    `;
  },

  /**
   * 渲染自定义任务编辑
   * @returns {string} HTML 字符串
   */
  renderCustomTaskEdit() {
    const customConfig = Storage.load('xiuyi_customConfig', {});
    const customTasks = customConfig.customTasks || [];

    let tasksHtml = '';
    customTasks.forEach((task, index) => {
      tasksHtml += `
        <div class="custom-task-item" id="custom-task-${index}">
          <span class="task-icon">${task.icon || '⭐'}</span>
          <div class="task-info">
            <div class="task-name">${task.name}</div>
            <div class="task-reward">⭐ ${task.reward}</div>
          </div>
          <button class="btn-delete" onclick="App.deleteCustomTask(${index})">✕</button>
        </div>
      `;
    });

    return `
      <button class="btn-add-task" onclick="App.toggleAddTaskForm()">
        <span>+</span> 添加自定义任务
      </button>
      <div class="add-task-form" id="add-task-form">
        <div class="form-group">
          <label>任务名称</label>
          <input type="text" id="new-task-name" placeholder="例如：练琴30分钟">
        </div>
        <div class="form-group">
          <label>任务图标</label>
          <select id="new-task-icon">
            <option value="⭐">⭐ 星星</option>
            <option value="🎹">🎹 钢琴</option>
            <option value="📖">📖 阅读</option>
            <option value="🪢">🪢 跳绳</option>
            <option value="🎨">🎨 画画</option>
            <option value="🎮">🎮 游戏</option>
            <option value="📚">📚 学习</option>
            <option value="🏃">🏃 运动</option>
            <option value="🧹">🧹 家务</option>
            <option value="✏️">✏️ 练字</option>
          </select>
        </div>
        <div class="form-group">
          <label>奖励星星</label>
          <input type="number" id="new-task-reward" value="2" min="1" max="20">
        </div>
        <div class="form-group">
          <label>任务描述</label>
          <input type="text" id="new-task-desc" placeholder="任务的具体要求">
        </div>
        <div class="form-actions">
          <button class="btn-save" onclick="App.addCustomTask()">添加</button>
          <button class="btn-edit-cancel" onclick="App.toggleAddTaskForm()">取消</button>
        </div>
      </div>
      ${tasksHtml}
    `;
  },

  /**
   * 渲染关卡奖励编辑
   * @returns {string} HTML 字符串
   */
  renderLevelRewardEdit() {
    const levels = Rewards.getAllLevels();
    const customConfig = Storage.load('xiuyi_customConfig', {});
    const customRewards = customConfig.levelRewards || {};

    return levels.map((level, index) => `
      <div class="level-edit-card">
        <div class="level-edit-icon" style="background: ${level.color}22">${level.icon}</div>
        <div class="level-edit-info">
          <div class="level-edit-name">${level.name} (${level.requiredWeeklyStars}⭐/周)</div>
          <div class="level-edit-target">当前奖励</div>
        </div>
        <div class="level-edit-reward">
          <input type="text" class="reward-input" id="level-reward-${index}"
            value="${customRewards[level.id] || level.reward}"
            placeholder="输入奖励内容"
            onchange="App.saveLevelReward(${level.id}, this.value)">
        </div>
      </div>
    `).join('');
  },

  /**
   * 添加自定义任务
   * @returns {void}
   */
  addCustomTask() {
    const name = document.getElementById('new-task-name').value.trim();
    const icon = document.getElementById('new-task-icon').value;
    const reward = parseInt(document.getElementById('new-task-reward').value) || 2;
    const description = document.getElementById('new-task-desc').value.trim();

    if (!name) {
      this.showToast('请输入任务名称');
      return;
    }

    const customConfig = Storage.load('xiuyi_customConfig', {});
    if (!customConfig.customTasks) {
      customConfig.customTasks = [];
    }

    customConfig.customTasks.push({
      name,
      icon,
      reward,
      description: description || name,
      id: 'custom_' + Date.now()
    });

    Storage.save('xiuyi_customConfig', customConfig);
    CONFIG.loadCustomConfig();

    this.showToast('任务添加成功！');
    this.renderSettings();
    this.renderTodayTasks();
  },

  /**
   * 删除自定义任务
   * @param {number} index - 任务索引
   * @returns {void}
   */
  deleteCustomTask(index) {
    if (!confirm('确定要删除这个任务吗？')) return;

    const customConfig = Storage.load('xiuyi_customConfig', {});
    if (customConfig.customTasks) {
      customConfig.customTasks.splice(index, 1);
      Storage.save('xiuyi_customConfig', customConfig);
      CONFIG.loadCustomConfig();

      this.showToast('任务已删除');
      this.renderSettings();
      this.renderTodayTasks();
    }
  },

  /**
   * 切换添加任务表单
   * @returns {void}
   */
  toggleAddTaskForm() {
    const form = document.getElementById('add-task-form');
    if (form) {
      form.classList.toggle('show');
    }
  },

  /**
   * 保存关卡奖励
   * @param {number} levelId - 关卡ID
   * @param {string} reward - 奖励内容
   * @returns {void}
   */
  saveLevelReward(levelId, reward) {
    if (!reward.trim()) {
      this.showToast('请输入奖励内容');
      this.renderSettings();
      return;
    }

    const customConfig = Storage.load('xiuyi_customConfig', {});
    if (!customConfig.levelRewards) {
      customConfig.levelRewards = {};
    }
    customConfig.levelRewards[levelId] = reward.trim();
    Storage.save('xiuyi_customConfig', customConfig);
    Rewards.updateLevelReward(levelId, reward.trim());

    this.showToast('奖励已更新');
    this.renderGoalBanner();
  },

  /**
   * 保存小朋友信息
   * @returns {void}
   */
  saveKidInfo() {
    const name = document.getElementById('kid-name').value.trim();
    const school = document.getElementById('kid-school').value.trim();
    const grade = document.getElementById('kid-grade').value.trim();

    if (!name) {
      this.showToast('请输入姓名');
      return;
    }

    Storage.saveKidInfo({ name, school, grade });
    this.showToast('信息已保存');
    this.updateGreeting(name);
  },

  /**
   * 更新问候语
   * @param {string} name - 姓名
   * @returns {void}
   */
  updateGreeting(name) {
    const greeting = document.getElementById('greeting-text');
    const hour = new Date().getHours();
    let prefix = '';

    if (hour >= 5 && hour < 12) {
      prefix = '早上好';
    } else if (hour >= 12 && hour < 18) {
      prefix = '下午好';
    } else {
      prefix = '晚上好';
    }

    if (greeting) {
      greeting.textContent = prefix + '，' + name + '！';
    }
  },

  // =====================================
  // 数据管理
  // =====================================

  /**
   * 确认重置今日任务
   * @returns {void}
   */
  confirmResetToday() {
    if (confirm('确定要重置今日任务吗？这只会清除今天的任务记录。')) {
      Storage.resetTodayTasksOnly();
      this.updateUI();
      this.showToast('今日任务已重置');
    }
  },

  /**
   * 确认重置每周数据
   * @returns {void}
   */
  confirmResetWeekly() {
    if (confirm('确定要重置每周数据吗？这会清除所有任务记录，但保留累计星星和成就。')) {
      Storage.resetWeeklyData();
      this.updateUI();
      this.showToast('每周数据已重置');
    }
  },

  /**
   * 确认清空所有数据
   * @returns {void}
   */
  confirmClearAll() {
    if (confirm('确定要清空所有数据吗？此操作不可恢复！')) {
      if (confirm('再次确认：删除所有数据？')) {
        Storage.clearAllData();
        location.reload();
      }
    }
  },

  // =====================================
  // 其他
  // =====================================

  /**
   * 显示提示消息
   * @param {string} message - 消息内容
   * @returns {void}
   */
  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }
};

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

// 导出到全局
window.App = App;