/**
 * 休一成长小助手 - 任务管理系统
 * 提供任务查询、完成和状态管理功能
 */

// 使用 config.js 中的任务定义
const DAILY_TASKS = CONFIG.DAILY_TASKS;
const BONUS_TASKS = CONFIG.BONUS_TASKS;
const MAX_DAILY_STARS = CONFIG.MAX_DAILY_STARS;

/**
 * 任务组工具函数
 * @namespace TaskGroups
 */
const TaskGroups = {
  /**
   * 获取所有任务组
   * @returns {Array} 任务组数组，每项包含 key, name, icon, tasks, totalReward
   */
  getGroups() {
    return Object.entries(DAILY_TASKS).map(([key, group]) => ({
      ...group,
      key,
      totalReward: group.tasks.reduce((sum, t) => sum + t.reward, 0)
    }));
  },

  /**
   * 获取指定任务组
   * @param {string} key - 任务组key（如 'morning'）
   * @returns {Object|undefined} 任务组对象
   */
  getGroup(key) {
    return DAILY_TASKS[key];
  },

  /**
   * 获取指定任务
   * @param {string} groupKey - 任务组key
   * @param {string} taskId - 任务ID
   * @returns {Object|undefined} 任务对象
   */
  getTask(groupKey, taskId) {
    const group = DAILY_TASKS[groupKey];
    if (!group) return null;
    return group.tasks.find(t => t.id === taskId);
  },

  /**
   * 获取所有加分任务
   * @returns {Array} 加分任务数组
   */
  getBonusTasks() {
    return BONUS_TASKS;
  },

  /**
   * 获取指定加分任务
   * @param {string} taskId - 任务ID
   * @returns {Object|undefined} 加分任务对象
   */
  getBonusTask(taskId) {
    return BONUS_TASKS.find(t => t.id === taskId);
  }
};

/**
 * 任务管理器
 * @namespace Tasks
 */
const Tasks = {
  /** 自定义任务列表 */
  customTasks: [],

  /**
   * 初始化 - 从存储加载自定义任务
   * @returns {void}
   */
  init() {
    this.customTasks = Storage.load('xiuyi_customTasks', []);
  },

  /**
   * 获取每日任务（带完成状态和跳过状态）
   * @returns {Object} 按组分组的任务对象
   */
  getDailyTasks() {
    const completed = Storage.load('xiuyi_dailyTasksCompleted', {});
    const skipped = Storage.getSkippedTasks();
    const today = Storage.getTodayDate();
    const todayCompleted = completed[today] || {};

    const groups = {};
    Object.entries(DAILY_TASKS).forEach(([key, group]) => {
      groups[key] = {
        ...group,
        tasks: group.tasks.map(task => ({
          ...task,
          completed: (todayCompleted[key] || []).includes(task.id),
          skipped: skipped[task.id] || false
        }))
      };
    });

    return groups;
  },

  /**
   * 获取加分任务（带今日完成次数）
   * @returns {Array} 加分任务数组，每项包含 completedCount
   */
  getBonusTasksWithStatus() {
    const completed = Storage.load('xiuyi_bonusTasksCompleted', {});
    const today = Storage.getTodayDate();
    const todayCompleted = completed[today] || {};

    return BONUS_TASKS.map(task => ({
      ...task,
      completedCount: todayCompleted[task.id] || 0
    }));
  },

  /**
   * 获取所有统计数据
   * @returns {Object} 统计数据对象
   */
  getAllStats() {
    const today = Storage.getTodayDate();
    const completed = Storage.load('xiuyi_dailyTasksCompleted', {});
    const todayCompleted = completed[today] || {};

    let totalDailyTasks = 0;
    let completedDailyTasks = 0;
    let totalDailyReward = 0;

    Object.values(DAILY_TASKS).forEach(group => {
      group.tasks.forEach(task => {
        totalDailyTasks++;
        totalDailyReward += task.reward;
        const groupKey = Object.keys(DAILY_TASKS).find(g =>
          DAILY_TASKS[g].tasks.some(t => t.id === task.id)
        );
        if ((todayCompleted[groupKey] || []).includes(task.id)) {
          completedDailyTasks++;
        }
      });
    });

    return {
      totalDailyTasks,
      completedDailyTasks,
      totalDailyReward,
      todayStars: Storage.getTodayStars(),
      totalStars: Storage.getStarCount(),
      weeklyStars: Storage.getWeeklyTotal(),
      completionRate: Math.round((completedDailyTasks / totalDailyTasks) * 100)
    };
  },

  /**
   * 完成单个任务
   * @param {string} taskType - 任务类型 ('bonus' 或组key)
   * @param {string} taskId - 任务ID
   * @returns {Object} 结果对象 { success, reward, message, totalStars, todayStars }
   */
  completeTask(taskType, taskId) {
    let task;
    if (taskType === 'bonus') {
      task = TaskGroups.getBonusTask(taskId);
    } else {
      task = TaskGroups.getTask(taskType, taskId);
    }

    if (!task) {
      return { success: false, message: '任务不存在' };
    }

    const isBonus = taskType === 'bonus';
    const storageKey = isBonus ? 'xiuyi_bonusTasksCompleted' : 'xiuyi_dailyTasksCompleted';
    const completed = Storage.load(storageKey, {});
    const today = Storage.getTodayDate();

    if (!completed[today]) {
      completed[today] = {};
    }

    // 检查是否已完成
    if (!isBonus) {
      if ((completed[today][taskType] || []).includes(taskId)) {
        return { success: false, message: '今天已完成过这个任务啦！' };
      }
    } else {
      if ((completed[today][taskId] || 0) >= task.maxPerDay) {
        return { success: false, message: `今天${task.name}已经完成${task.maxPerDay}次了，明天再来吧！` };
      }
    }

    // 计算实际奖励
    let actualReward = task.reward;
    let message = '';

    if (!isBonus) {
      // 每日任务：达到上限也允许完成，只是奖励为0
      const todayStars = Storage.getTodayStars();
      if (todayStars >= MAX_DAILY_STARS && MAX_DAILY_STARS > 0) {
        actualReward = 0;
        message = '今日星星已达上限，但任务已完成！';
      }
    }
    // 加分任务：每次完成都加分，不限制（只要在maxPerDay内）

    // 标记为完成
    if (!isBonus) {
      if (!completed[today][taskType]) {
        completed[today][taskType] = [];
      }
      completed[today][taskType].push(taskId);
    } else {
      completed[today][taskId] = (completed[today][taskId] || 0) + 1;
    }

    Storage.save(storageKey, completed);

    // 更新星星和成就
    if (actualReward > 0) {
      Storage.addTodayStars(actualReward);
      Storage.addStars(actualReward);
      Storage.addCompletedTask({ ...task, taskType, rewardEarned: actualReward });
      Storage.updateWeeklyData(today, actualReward);

      const totalStars = Storage.getStarCount();
      Rewards.checkAchievements(totalStars);
      Rewards.checkLevels(totalStars);
    }

    return {
      success: true,
      reward: actualReward,
      task: task,
      totalStars: Storage.getStarCount(),
      todayStars: Storage.getTodayStars(),
      message: message
    };
  },

  /**
   * 跳过单个任务（记录但不奖励星星）
   * @param {string} taskType - 任务类型（组key）
   * @param {string} taskId - 任务ID
   * @returns {Object} 结果对象 { success, message, task }
   */
  skipTask(taskType, taskId) {
    const task = TaskGroups.getTask(taskType, taskId);
    if (!task) {
      return { success: false, message: '任务不存在' };
    }

    const completed = Storage.load('xiuyi_dailyTasksCompleted', {});
    const today = Storage.getTodayDate();
    const todayCompleted = completed[today] || {};

    // 检查是否已完成
    if ((todayCompleted[taskType] || []).includes(taskId)) {
      return { success: false, message: '任务已完成，不能跳过' };
    }

    // 检查是否已跳过
    const skipped = Storage.getSkippedTasks();
    if (skipped[taskId]) {
      return { success: false, message: '已经标记过这个任务了' };
    }

    // 标记为跳过
    Storage.skipTask(taskId);

    return {
      success: true,
      message: '已记录为未完成，明天可以继续努力！',
      task: task
    };
  },

  /**
   * 获取今日各组完成进度
   * @returns {Object} 按组key分组的进度
   */
  getTodayProgress() {
    const completed = Storage.load('xiuyi_dailyTasksCompleted', {});
    const today = Storage.getTodayDate();
    const todayCompleted = completed[today] || {};

    const progress = {};
    Object.entries(DAILY_TASKS).forEach(([key, group]) => {
      const groupCompleted = todayCompleted[key] || [];
      progress[key] = {
        completed: groupCompleted.length,
        total: group.tasks.length,
        percentage: Math.round((groupCompleted.length / group.tasks.length) * 100)
      };
    });

    return progress;
  },

  /**
   * 获取整体完成百分比
   * @returns {number} 0-100
   */
  getCompletionPercentage() {
    const stats = this.getAllStats();
    return Math.round((stats.completedDailyTasks / stats.totalDailyTasks) * 100);
  },

  /**
   * 获取简化的任务数据（用于渲染）
   * @returns {Object} 简化任务数据
   */
  getSimplifiedTasks() {
    const groups = this.getDailyTasks();
    const progress = this.getTodayProgress();
    const bonusTasks = TaskGroups.getBonusTasks();

    return {
      groups: Object.entries(groups).map(([key, group]) => ({
        key,
        name: group.name,
        icon: group.icon,
        tasks: group.tasks,
        progress: progress[key]
      })),
      bonusTasks: bonusTasks,
      totalTasks: Object.values(groups).reduce((sum, g) => sum + g.tasks.length, 0),
      completedTasks: Object.values(progress).reduce((sum, p) => sum + p.completed, 0)
    };
  },

  /**
   * 重置今日星星为0
   * @returns {void}
   */
  resetTodayTasks() {
    Storage.setTodayStars(0);
  }
};

// 初始化
Tasks.init();
window.Tasks = Tasks;
window.TaskGroups = TaskGroups;