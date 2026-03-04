/**
 * 休一成长小助手 - 奖励系统
 * 关卡、成就和奖励管理
 * 关卡基于：周总分 = 每日星星总和
 */

/**
 * 奖励管理器
 * @namespace Rewards
 */
const Rewards = {
  // =====================================
  // 关卡定义
  // =====================================

  /**
   * 关卡定义 - 基于周总分（每日星星总和）
   * @type {Array}
   * @description 周总分 ≈ 每日任务(约51星) × 7天 ≈ 357星/周
   */
  LEVELS: [
    {
      id: 1,
      name: '萌芽新星',
      icon: '🌱',
      requiredWeeklyStars: 0,
      reward: '继续加油！',
      rewardIcon: '💪',
      color: '#4ECDC4',
      description: '刚开始成长之旅'
    },
    {
      id: 2,
      name: '初露锋芒',
      icon: '🌟',
      requiredWeeklyStars: 200,
      reward: '选择小零食一包',
      rewardIcon: '🍪',
      color: '#FFD93D',
      description: '本周获得200星'
    },
    {
      id: 3,
      name: '进步之星',
      icon: '⭐',
      requiredWeeklyStars: 300,
      reward: '选择饮料一瓶',
      rewardIcon: '🥤',
      color: '#FF9A9E',
      description: '本周获得300星'
    },
    {
      id: 4,
      name: '学习小能手',
      icon: '📚',
      requiredWeeklyStars: 400,
      reward: '看电视30分钟',
      rewardIcon: '📺',
      color: '#74B9FF',
      description: '本周获得400星'
    },
    {
      id: 5,
      name: '自律达人',
      icon: '🏆',
      requiredWeeklyStars: 500,
      reward: '选择冰淇淋一个',
      rewardIcon: '🍦',
      color: '#A8A4FF',
      description: '本周获得500星'
    },
    {
      id: 6,
      name: '时间管理师',
      icon: '🧙',
      requiredWeeklyStars: 550,
      reward: '额外自由活动时间30分钟',
      rewardIcon: '⏰',
      color: '#FF6B9D',
      description: '本周获得550星'
    },
    {
      id: 7,
      name: '成长大师',
      icon: '👑',
      requiredWeeklyStars: 600,
      reward: '选择玩具/图书一件',
      rewardIcon: '🎁',
      color: '#FF6B6B',
      description: '本周获得600星'
    },
    {
      id: 8,
      name: '超级明星',
      icon: '🌟',
      requiredWeeklyStars: 650,
      reward: '科技馆/博物馆一日游',
      rewardIcon: '🏛️',
      color: '#FFD700',
      description: '本周获得650星'
    },
    {
      id: 9,
      name: '卓越之星',
      icon: '💎',
      requiredWeeklyStars: 700,
      reward: '实现一个小愿望',
      rewardIcon: '✨',
      color: '#9B59B6',
      description: '本周获得700星'
    }
  ],

  // =====================================
  // 成就定义
  // =====================================

  /**
   * 成就定义
   * @type {Array}
   */
  ACHIEVEMENTS: [
    // 🌟 星星收集类
    {
      id: 'first_star',
      name: '第一颗星',
      icon: '🌟',
      description: '获得第一颗星星',
      requiredStars: 1,
      unlockedMessage: '太棒了！获得了第一颗成长星！'
    },
    {
      id: 'stars_10',
      name: '十全十美',
      icon: '💫',
      description: '累计获得10颗星星',
      requiredStars: 10,
      unlockedMessage: '太厉害了！已经收集10颗星了！'
    },
    {
      id: 'stars_50',
      name: '星光闪闪',
      icon: '✨',
      description: '累计获得50颗星星',
      requiredStars: 50,
      unlockedMessage: '闪闪发光！50颗星达成！'
    },
    {
      id: 'stars_100',
      name: '星辰大海',
      icon: '🌌',
      description: '累计获得100颗星星',
      requiredStars: 100,
      unlockedMessage: '星辰大海！100颗星超级厉害！'
    },

    // 📅 连续打卡类
    {
      id: 'streak_3',
      name: '三天坚持',
      icon: '🔥',
      description: '连续3天完成任务',
      requiredStars: 0,
      special: 'streak',
      streakDays: 3,
      unlockedMessage: '太有毅力了！连续3天坚持！'
    },
    {
      id: 'streak_7',
      name: '一周达人',
      icon: '📅',
      description: '连续7天完成任务',
      requiredStars: 0,
      special: 'streak',
      streakDays: 7,
      unlockedMessage: '一周达人！整整7天每天都完成！'
    },
    {
      id: 'streak_14',
      name: '双周冠军',
      icon: '🏅',
      description: '连续14天完成任务',
      requiredStars: 0,
      special: 'streak',
      streakDays: 14,
      unlockedMessage: '双周冠军！两周每天都坚持！'
    },
    {
      id: 'streak_30',
      name: '月度之星',
      icon: '🥇',
      description: '连续30天完成任务',
      requiredStars: 0,
      special: 'streak',
      streakDays: 30,
      unlockedMessage: '月度之星！整整一个月每天完成！'
    },

    // 🎵 特长发展类
    {
      id: 'piano_week',
      name: '钢琴小演奏家',
      icon: '🎹',
      description: '练习钢琴5次',
      requiredStars: 0,
      special: 'count',
      category: 'music',
      target: 5,
      unlockedMessage: '钢琴小演奏家！琴技进步啦！'
    },
    {
      id: 'wushu_week',
      name: '武术小高手',
      icon: '🥋',
      description: '武术基本功练习7天',
      requiredStars: 0,
      special: 'wushu_streak',
      target: 7,
      unlockedMessage: '武术小高手！身体越来越棒！'
    },
    {
      id: 'exercise_daily',
      name: '运动健将',
      icon: '⚡',
      description: '每天坚持运动',
      requiredStars: 0,
      special: 'count',
      category: 'exercise',
      target: 10,
      unlockedMessage: '运动健将！身体倍儿棒！'
    },

    // 🤝 社交品德类
    {
      id: 'help_5',
      name: '热心小帮手',
      icon: '🤝',
      description: '帮助同学5次',
      requiredStars: 0,
      special: 'count',
      category: 'help',
      target: 5,
      unlockedMessage: '热心小帮手！同学们都喜欢！'
    },
    {
      id: 'homework_neat',
      name: '字迹工整',
      icon: '✏️',
      description: '认真写作业5次',
      requiredStars: 0,
      special: 'count',
      category: 'homework',
      target: 5,
      unlockedMessage: '字迹工整！作业像印刷的一样！'
    },

    // 🎖️ 学校荣誉类
    {
      id: 'duty_3',
      name: '值日小能手',
      icon: '🧹',
      description: '认真值日3次',
      requiredStars: 0,
      special: 'count',
      category: 'duty',
      target: 3,
      unlockedMessage: '值日小能手！班级干净整洁！'
    },
    {
      id: 'award_first',
      name: '首次获奖',
      icon: '🏆',
      description: '获得学校奖项',
      requiredStars: 0,
      special: 'once',
      category: 'award',
      unlockedMessage: '首次获奖！太骄傲了！'
    }
  ],

  /** 待显示的解锁通知 */
  pendingUnlock: null,

  // =====================================
  // 关卡相关方法
  // =====================================

  /**
   * 获取所有关卡状态（基于周总分）
   * @returns {Array} 关卡数组，每项包含 unlocked, current, progress, starsNeeded
   */
  getAllLevels() {
    const unlocked = Storage.getUnlockedLevels();
    const weeklyStars = Storage.getWeeklyTotal();
    const currentLevel = this.getCurrentLevel(weeklyStars);

    return this.LEVELS.map(level => ({
      ...level,
      unlocked: unlocked.includes(level.id),
      current: level.id === currentLevel,
      progress: this.getLevelProgress(level, weeklyStars),
      starsNeeded: Math.max(0, level.requiredWeeklyStars - weeklyStars)
    }));
  },

  /**
   * 获取当前关卡（基于周总分）
   * @param {number} weeklyStars - 周总分
   * @returns {number} 当前关卡ID
   */
  getCurrentLevel(weeklyStars) {
    let currentLevel = 1;
    for (const level of this.LEVELS) {
      if (weeklyStars >= level.requiredWeeklyStars) {
        currentLevel = level.id;
      }
    }
    return currentLevel;
  },

  /**
   * 获取关卡进度百分比（基于周总分）
   * @returns {number} 0-100
   */
  getLevelProgressPercentage() {
    const weeklyStars = Storage.getWeeklyTotal();
    const maxStars = this.LEVELS[this.LEVELS.length - 1].requiredWeeklyStars;
    return Math.min(100, Math.round((weeklyStars / maxStars) * 100));
  },

  /**
   * 获取关卡进度（基于周总分）
   * @param {Object} level - 关卡对象
   * @param {number} weeklyStars - 周总分
   * @returns {number} 0-100
   */
  getLevelProgress(level, weeklyStars) {
    const prevLevel = this.LEVELS.find(l => l.id === level.id - 1);
    const startStars = prevLevel ? prevLevel.requiredWeeklyStars : 0;
    const endStars = level.requiredWeeklyStars;
    const progressStars = endStars - startStars;
    const earnedStars = weeklyStars - startStars;
    return Math.min(100, Math.round((earnedStars / progressStars) * 100));
  },

  /**
   * 检查并解锁关卡（基于周总分）
   * @param {number} weeklyStars - 周总分
   * @returns {boolean} 是否解锁了新关卡
   */
  checkLevels(weeklyStars) {
    const unlocked = Storage.getUnlockedLevels();

    for (const level of this.LEVELS) {
      if (!unlocked.includes(level.id) && weeklyStars >= level.requiredWeeklyStars) {
        if (Storage.unlockLevel(level.id)) {
          this.pendingUnlock = {
            type: 'level',
            data: level
          };
          return true;
        }
      }
    }
    return false;
  },

  /**
   * 获取关卡等级名称（用于显示）
   * @returns {Object} { name, icon, color, description }
   */
  getLevelDisplayName() {
    const weeklyStars = Storage.getWeeklyTotal();
    const level = this.LEVELS.find(l => weeklyStars < l.requiredWeeklyStars) || this.LEVELS[this.LEVELS.length - 1];
    return {
      name: level.name,
      icon: level.icon,
      color: level.color,
      description: level.description
    };
  },

  /**
   * 更新关卡奖励（内存中）
   * @param {number} levelId - 关卡ID
   * @param {string} reward - 奖励内容
   * @returns {void}
   */
  updateLevelReward(levelId, reward) {
    const level = this.LEVELS.find(l => l.id === levelId);
    if (level) {
      level.reward = reward;
    }
  },

  // =====================================
  // 成就相关方法
  // =====================================

  /**
   * 获取所有成就状态
   * @returns {Array} 成就数组，每项包含 unlocked, progress
   */
  getAllAchievements() {
    const unlocked = Storage.getUnlockedAchievements();
    const totalStars = Storage.getStarCount();

    return this.ACHIEVEMENTS.map(achievement => ({
      ...achievement,
      unlocked: unlocked.includes(achievement.id),
      progress: this.getAchievementProgress(achievement, totalStars)
    }));
  },

  /**
   * 获取成就进度
   * @param {Object} achievement - 成就对象
   * @param {number} totalStars - 累计星星
   * @returns {number} 0-100
   */
  getAchievementProgress(achievement, totalStars) {
    if (achievement.special) {
      switch (achievement.special) {
        case 'streak':
          return this.getStreakProgress(achievement.streakDays);
        case 'count':
          return this.getCategoryProgress(achievement.category, achievement.target);
        case 'wushu_streak':
          return this.getWushuStreakProgress(achievement.target);
        case 'once':
          return this.getAwardProgress() ? 100 : 0;
        default:
          return 0;
      }
    }
    return Math.min(100, Math.round((totalStars / achievement.requiredStars) * 100));
  },

  /**
   * 获取连续完成任务天数
   * @param {number} targetDays - 目标天数
   * @returns {number} 0-100
   */
  getStreakProgress(targetDays) {
    const completed = Storage.getCompletedTasks();
    if (completed.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 60; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dateStr = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;

      const dayTasks = completed.filter(t => t.completedAt.startsWith(dateStr));
      if (dayTasks.length > 0) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    return Math.min(100, Math.round((streak / targetDays) * 100));
  },

  /**
   * 获取分类任务完成次数
   * @param {string} category - 类别
   * @param {number} target - 目标次数
   * @returns {number} 0-100
   */
  getCategoryProgress(category, target) {
    const completed = Storage.getCompletedTasks();
    const count = completed.filter(t => t.category === category).length;
    return Math.min(100, Math.round((count / target) * 100));
  },

  /**
   * 获取武术连续练习天数
   * @param {number} targetDays - 目标天数
   * @returns {number} 0-100
   */
  getWushuStreakProgress(targetDays) {
    const completed = Storage.getCompletedTasks();
    if (completed.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 60; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dateStr = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;

      const dayTasks = completed.filter(t =>
        (t.category === 'wushu' || t.id?.includes('wushu')) &&
        t.completedAt.startsWith(dateStr)
      );
      if (dayTasks.length > 0) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    return Math.min(100, Math.round((streak / targetDays) * 100));
  },

  /**
   * 获取获奖状态
   * @returns {number} 0 或 100
   */
  getAwardProgress() {
    const completed = Storage.getCompletedTasks();
    return completed.some(t => t.category === 'award') ? 100 : 0;
  },

  /**
   * 检查成就（基于累计总分）
   * @param {number} totalStars - 累计总分
   * @returns {boolean} 是否解锁了新成就
   */
  checkAchievements(totalStars) {
    const unlocked = Storage.getUnlockedAchievements();

    for (const achievement of this.ACHIEVEMENTS) {
      if (!unlocked.includes(achievement.id)) {
        if (this.shouldUnlockAchievement(achievement, totalStars)) {
          Storage.unlockAchievement(achievement.id);
          this.pendingUnlock = {
            type: 'achievement',
            data: achievement
          };
          return true;
        }
      }
    }
    return false;
  },

  /**
   * 判断是否应该解锁成就
   * @param {Object} achievement - 成就对象
   * @param {number} totalStars - 累计星星
   * @returns {boolean} 是否应该解锁
   */
  shouldUnlockAchievement(achievement, totalStars) {
    if (achievement.special) {
      switch (achievement.special) {
        case 'streak':
          return this.getStreakProgress(achievement.streakDays) >= 100;
        case 'count':
          return this.getCategoryProgress(achievement.category, achievement.target) >= 100;
        case 'wushu_streak':
          return this.getWushuStreakProgress(achievement.target) >= 100;
        case 'once':
          return this.getAwardProgress() === 100;
        default:
          return false;
      }
    }
    return totalStars >= achievement.requiredStars;
  },

  // =====================================
  // 通知相关方法
  // =====================================

  /**
   * 获取待显示的解锁通知（消费性调用）
   * @returns {Object|null} { type, data } 或 null
   */
  getPendingUnlock() {
    const unlock = this.pendingUnlock;
    this.pendingUnlock = null;
    return unlock;
  },

  // =====================================
  // 报告相关方法
  // =====================================

  /**
   * 生成周报数据
   * @returns {Object} 周报数据对象
   */
  generateWeeklyReport() {
    const weeklyData = Storage.getWeeklyData();
    const today = new Date();
    const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

    // 获取本周日期
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay() + 1);

    const chartData = [];
    let totalStars = 0;
    let daysWithTasks = 0;

    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      const stars = weeklyData[dateStr] || 0;

      chartData.push({
        day: weekDays[i],
        date: dateStr,
        stars: stars
      });

      totalStars += stars;
      if (stars > 0) daysWithTasks++;
    }

    // 找出最佳表现日
    const bestDay = chartData.reduce((best, current) =>
      current.stars > best.stars ? current : best
    , chartData[0] || { day: '', stars: 0 });

    // 基于周总分获取当前关卡
    const weeklyTotal = Storage.getWeeklyTotal();
    const currentLevel = this.getCurrentLevel(weeklyTotal);
    const currentLevelInfo = this.LEVELS.find(l => l.id === currentLevel) || this.LEVELS[0];

    return {
      chartData: chartData,
      totalStars: totalStars,
      daysWithTasks: daysWithTasks,
      bestDay: bestDay,
      totalAchievements: Storage.getUnlockedAchievements().length,
      weeklyTotal: weeklyTotal,
      currentLevel: currentLevel,
      currentLevelInfo: currentLevelInfo
    };
  },

  // =====================================
  // 配置相关方法
  // =====================================

  /**
   * 从存储加载自定义关卡奖励
   * @returns {void}
   */
  loadCustomRewards() {
    try {
      const customConfig = localStorage.getItem('xiuyi_customConfig');
      if (customConfig) {
        const config = JSON.parse(customConfig);
        if (config.levelRewards) {
          Object.keys(config.levelRewards).forEach(levelId => {
            const level = this.LEVELS.find(l => l.id === parseInt(levelId));
            if (level) {
              level.reward = config.levelRewards[levelId];
            }
          });
        }
      }
    } catch (e) {
      console.error('加载自定义关卡奖励失败:', e);
    }
  }
};

// 初始化时加载自定义奖励
Rewards.loadCustomRewards();

window.Rewards = Rewards;