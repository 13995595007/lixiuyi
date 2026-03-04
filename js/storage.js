/**
 * 休一成长小助手 - 本地存储管理模块
 * 使用 LocalStorage 实现数据持久化
 */

// 检查 localStorage 是否可用
const isStorageAvailable = (() => {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
})();

/**
 * 存储管理器
 * @namespace Storage
 */
const Storage = {
  /** 存储键名映射 */
  KEYS: {
    TASKS: 'xiuyi_tasks',
    STAR_COUNT: 'xiuyi_starCount',
    TODAY_STARS: 'xiuyi_todayStars',
    LAST_LOGIN_DATE: 'xiuyi_lastLoginDate',
    COMPLETED_TASKS: 'xiuyi_completedTasks',
    WEEKLY_DATA: 'xiuyi_weeklyData',
    UNLOCKED_ACHIEVEMENTS: 'xiuyi_achievements',
    UNLOCKED_LEVELS: 'xiuyi_levels',
    USER_SETTINGS: 'xiuyi_settings',
    KID_INFO: 'xiuyi_kidInfo',
    SKIPPED_TASKS: 'xiuyi_skippedTasks'
  },

  // =====================================
  // 基础存储操作
  // =====================================

  /**
   * 保存数据到本地存储
   * @param {string} key - 存储键名
   * @param {*} data - 要保存的数据
   * @returns {boolean} 保存是否成功
   */
  save(key, data) {
    if (!isStorageAvailable) {
      console.warn('localStorage 不可用');
      return false;
    }
    try {
      const serialized = JSON.stringify(data);
      localStorage.setItem(key, serialized);
      return true;
    } catch (error) {
      console.error(`保存数据失败 [${key}]:`, error);
      return false;
    }
  },

  /**
   * 从本地存储读取数据
   * @param {string} key - 存储键名
   * @param {*} [defaultValue=null] - 默认值
   * @returns {*} 读取的数据或默认值
   */
  load(key, defaultValue = null) {
    if (!isStorageAvailable) {
      console.warn('localStorage 不可用');
      return defaultValue;
    }
    try {
      const serialized = localStorage.getItem(key);
      if (serialized === null) return defaultValue;
      return JSON.parse(serialized);
    } catch (error) {
      console.error(`读取数据失败 [${key}]:`, error);
      return defaultValue;
    }
  },

  /**
   * 删除本地存储数据
   * @param {string} key - 存储键名
   * @returns {boolean} 操作是否成功
   */
  remove(key) {
    if (!isStorageAvailable) {
      return false;
    }
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`删除数据失败 [${key}]:`, error);
      return false;
    }
  },

  /**
   * 清空所有应用数据
   * @returns {void}
   */
  clearAll() {
    Object.values(this.KEYS).forEach(key => this.remove(key));
  },

  // =====================================
  // 跳过任务管理（三态功能）
  // =====================================

  /**
   * 获取今日跳过的任务列表
   * @returns {Object} 格式: { "taskId": true }
   */
  getSkippedTasks() {
    const today = this.getTodayDate();
    const data = this.load(this.KEYS.SKIPPED_TASKS, {});
    return data[today] || {};
  },

  /**
   * 标记任务跳过
   * @param {string} taskId - 任务ID
   * @returns {boolean} 是否成功
   */
  skipTask(taskId) {
    const today = this.getTodayDate();
    const data = this.load(this.KEYS.SKIPPED_TASKS, {});
    if (!data[today]) data[today] = {};
    data[today][taskId] = true;
    return this.save(this.KEYS.SKIPPED_TASKS, data);
  },

  // =====================================
  // 星星管理
  // =====================================

  /**
   * 获取星星总数（累计）
   * @returns {number} 累计星星数
   */
  getStarCount() {
    return this.load(this.KEYS.STAR_COUNT, 0);
  },

  /**
   * 设置星星总数
   * @param {number} count - 星星数量
   * @returns {boolean} 保存是否成功
   */
  setStarCount(count) {
    return this.save(this.KEYS.STAR_COUNT, count);
  },

  /**
   * 增加星星
   * @param {number} amount - 增加数量
   * @returns {boolean} 保存是否成功
   */
  addStars(amount) {
    const current = this.getStarCount();
    return this.setStarCount(current + amount);
  },

  /**
   * 减少星星
   * @param {number} amount - 减少数量
   * @returns {boolean} 保存是否成功
   */
  deductStars(amount) {
    const current = this.getStarCount();
    const newCount = Math.max(0, current - amount);
    return this.setStarCount(newCount);
  },

  /**
   * 获取今日星星
   * @returns {number} 今日星星数
   */
  getTodayStars() {
    return this.load(this.KEYS.TODAY_STARS, 0);
  },

  /**
   * 设置今日星星（每日重置）
   * @param {number} count - 星星数量
   * @returns {boolean} 保存是否成功
   */
  setTodayStars(count) {
    return this.save(this.KEYS.TODAY_STARS, count);
  },

  /**
   * 增加今日星星（带每日重置检查）
   * @param {number} amount - 增加数量
   * @returns {boolean} 保存是否成功
   * @description 如果检测到新的一天，会自动重置今日星星为0
   */
  addTodayStars(amount) {
    const today = this.getTodayDate();
    const lastLogin = this.load(this.KEYS.LAST_LOGIN_DATE);

    // 如果是新的一天，重置今日星星
    if (lastLogin !== today) {
      this.setTodayStars(0);
      this.save(this.KEYS.LAST_LOGIN_DATE, today);
    }

    const current = this.getTodayStars();
    const newCount = Math.min(CONSTANTS.MAX_DAILY_STARS, current + amount);
    return this.setTodayStars(newCount);
  },

  // =====================================
  // 日期相关
  // =====================================

  /**
   * 获取当前日期字符串
   * @returns {string} 日期字符串（格式：YYYY-MM-DD）
   */
  getTodayDate() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  },

  /**
   * 检查是否是今天首次打开
   * @returns {boolean} 是否首次打开
   */
  isFirstOpenToday() {
    const today = this.getTodayDate();
    const lastLogin = this.load(this.KEYS.LAST_LOGIN_DATE);
    return lastLogin !== today;
  },

  /**
   * 记录今日登录
   * @returns {void}
   */
  recordLogin() {
    this.save(this.KEYS.LAST_LOGIN_DATE, this.getTodayDate());
  },

  /**
   * 检查是否是周一
   * @returns {boolean} 是否周一
   */
  isMonday() {
    const today = new Date();
    return today.getDay() === 1;
  },

  /**
   * 检查是否需要每周清零
   * @returns {boolean} 是否执行了清零
   */
  checkWeeklyReset() {
    const lastReset = this.load('xiuyi_lastWeeklyReset');
    const today = this.getTodayDate();
    const todayDate = new Date();

    // 如果是周一且今天还没清零过
    if (this.isMonday() && lastReset !== today) {
      this.performWeeklyReset(today);
      this.save('xiuyi_lastWeeklyReset', today);
      return true;
    }
    return false;
  },

  // =====================================
  // 任务管理
  // =====================================

  /**
   * 获取任务列表
   * @returns {Array} 任务数组
   */
  getTasks() {
    return this.load(this.KEYS.TASKS, []);
  },

  /**
   * 保存任务列表
   * @param {Array} tasks - 任务数组
   * @returns {boolean} 保存是否成功
   */
  saveTasks(tasks) {
    return this.save(this.KEYS.TASKS, tasks);
  },

  /**
   * 获取已完成的任务记录
   * @returns {Array} 已完成任务记录数组
   */
  getCompletedTasks() {
    return this.load(this.KEYS.COMPLETED_TASKS, []);
  },

  /**
   * 保存已完成的任务
   * @param {Array} tasks - 已完成任务数组
   * @returns {boolean} 保存是否成功
   */
  saveCompletedTasks(tasks) {
    return this.save(this.KEYS.COMPLETED_TASKS, tasks);
  },

  /**
   * 添加完成记录
   * @param {Object} task - 任务对象
   * @returns {boolean} 保存是否成功
   * @description 自动清理30天前的记录
   */
  addCompletedTask(task) {
    const tasks = this.getCompletedTasks();
    const record = {
      ...task,
      completedAt: new Date().toISOString()
    };
    tasks.unshift(record);
    // 只保留最近30天的记录
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
    const filtered = tasks.filter(t => new Date(t.completedAt).getTime() > thirtyDaysAgo);
    return this.saveCompletedTasks(filtered);
  },

  // =====================================
  // 周数据管理
  // =====================================

  /**
   * 获取本周数据
   * @returns {Object} 本周每日星星 `{ "2024-01-15": 50 }`
   */
  getWeeklyData() {
    return this.load(this.KEYS.WEEKLY_DATA, {});
  },

  /**
   * 更新本周数据
   * @param {string} date - 日期字符串（YYYY-MM-DD）
   * @param {number} stars - 星星数
   * @returns {boolean} 保存是否成功
   */
  updateWeeklyData(date, stars) {
    const data = this.getWeeklyData();
    data[date] = (data[date] || 0) + stars;
    return this.save(this.KEYS.WEEKLY_DATA, data);
  },

  /**
   * 获取本周总星星数
   * @returns {number} 本周总星星数
   */
  getWeeklyTotal() {
    const data = this.getWeeklyData();
    return Object.values(data).reduce((sum, stars) => sum + stars, 0);
  },

  // =====================================
  // 成就/关卡
  // =====================================

  /**
   * 获取已解锁成就
   * @returns {Array} 已解锁成就ID数组
   */
  getUnlockedAchievements() {
    return this.load(this.KEYS.UNLOCKED_ACHIEVEMENTS, []);
  },

  /**
   * 解锁成就
   * @param {string} achievementId - 成就ID
   * @returns {boolean} 是否是新解锁
   */
  unlockAchievement(achievementId) {
    const unlocked = this.getUnlockedAchievements();
    if (!unlocked.includes(achievementId)) {
      unlocked.push(achievementId);
      this.save(this.KEYS.UNLOCKED_ACHIEVEMENTS, unlocked);
      return true;
    }
    return false;
  },

  /**
   * 获取已解锁关卡
   * @returns {Array} 已解锁关卡ID数组
   */
  getUnlockedLevels() {
    return this.load(this.KEYS.UNLOCKED_LEVELS, [1]);
  },

  /**
   * 解锁关卡
   * @param {number} levelId - 关卡ID
   * @returns {boolean} 是否是新解锁
   */
  unlockLevel(levelId) {
    const unlocked = this.getUnlockedLevels();
    if (!unlocked.includes(levelId)) {
      unlocked.push(levelId);
      this.save(this.KEYS.UNLOCKED_LEVELS, unlocked.sort());
      return true;
    }
    return false;
  },

  // =====================================
  // 用户信息
  // =====================================

  /**
   * 保存小朋友信息
   * @param {Object} info - 信息对象 { name?, school?, grade? }
   * @returns {boolean} 保存是否成功
   */
  saveKidInfo(info) {
    const current = this.load(this.KEYS.KID_INFO, {
      name: '休一',
      school: '晋光小学',
      grade: '一年级'
    });
    return this.save(this.KEYS.KID_INFO, { ...current, ...info });
  },

  /**
   * 获取小朋友信息
   * @returns {Object} 小朋友信息 { name, school, grade }
   */
  getKidInfo() {
    return this.load(this.KEYS.KID_INFO, {
      name: '休一',
      school: '晋光小学',
      grade: '一年级'
    });
  },

  // =====================================
  // 用户设置
  // =====================================

  /**
   * 保存用户设置
   * @param {Object} settings - 设置对象
   * @returns {boolean} 保存是否成功
   */
  saveSettings(settings) {
    const current = this.load(this.KEYS.USER_SETTINGS, {});
    return this.save(this.KEYS.USER_SETTINGS, { ...current, ...settings });
  },

  /**
   * 加载用户设置
   * @returns {Object} 用户设置
   */
  loadSettings() {
    return this.load(this.KEYS.USER_SETTINGS, {});
  },

  // =====================================
  // 数据重置
  // =====================================

  /**
   * 执行每周清零（清空每日任务状态，保留累计星星和成就）
   * @param {string} today - 今天日期
   * @returns {void}
   */
  performWeeklyReset(today) {
    // 清空今日星星
    this.setTodayStars(0);
    // 清空每日任务完成状态
    this.save('xiuyi_dailyTasksCompleted', {});
    // 清空加分任务完成状态
    this.save('xiuyi_bonusTasksCompleted', {});
    // 清空跳过任务记录（三态功能）
    this.save(this.KEYS.SKIPPED_TASKS, {});
    console.log(`[${today}] 每周数据已清零`);
  },

  /**
   * 完全清空所有数据（谨慎使用）
   * @returns {void}
   * @description 清空所有星星、任务记录、成就、关卡和每周数据
   */
  clearAllData() {
    const warning = '[休一成长小助手] 完全清空数据';
    console.warn(warning);
    console.warn('将清空以下数据:');
    console.warn('- 所有星星');
    console.warn('- 任务完成记录');
    console.warn('- 成就和关卡');
    console.warn('- 每周数据');
    Object.values(this.KEYS).forEach(key => {
      console.log(` 清除: ${key}`);
      this.remove(key);
    });
    // 清除额外的键
    this.remove('xiuyi_dailyTasksCompleted');
    this.remove('xiuyi_bonusTasksCompleted');
    this.remove('xiuyi_lastWeeklyReset');
    this.remove('xiuyi_customTasks');
    console.log('[休一成长小助手] 数据已完全清空，页面将刷新');
    setTimeout(() => location.reload(), 1000);
  },

  /**
   * 重置今日任务状态（保留累计数据）
   * @returns {void}
   */
  resetTodayTasksOnly() {
    this.setTodayStars(0);
    this.save('xiuyi_dailyTasksCompleted', {});
    this.save('xiuyi_bonusTasksCompleted', {});
    console.log('[休一成长小助手] 今日任务已重置');
    setTimeout(() => location.reload(), 500);
  },

  /**
   * 重置每周数据（保留累计星星和成就）
   * @returns {void}
   */
  resetWeeklyData() {
    this.save('xiuyi_weeklyData', {});
    this.save('xiuyi_dailyTasksCompleted', {});
    this.save('xiuyi_bonusTasksCompleted', {});
    console.log('[休一成长小助手] 每周数据已重置');
    setTimeout(() => location.reload(), 500);
  }
};

// 导出
window.Storage = Storage;

// 控制台命令（方便家长操作）
console.log('%c🌟 休一成长小助手 - 控制台命令', 'font-size: 16px; font-weight: bold; color: #4ECDC4;');
console.log('%cStorage.clearAllData() - 完全清空所有数据（谨慎使用）', 'color: #FF6B6B;');
console.log('%cStorage.resetTodayTasksOnly() - 重置今日任务状态', 'color: #FFD93D;');
console.log('%cStorage.resetWeeklyData() - 重置每周数据', 'color: #74B9FF;');
console.log('%cStorage.getKidInfo() - 查看小朋友信息', 'color: #A8A4FF;');
console.log('%cStorage.saveKidInfo({name: "新名字", school: "新学校", grade: "新年级"}) - 修改小朋友信息', 'color: #A8A4FF;');