/**
 * 休一成长小助手 - 任务配置
 * 包含每日任务分组、特别加分任务和可配置参数
 */

const CONFIG = {
  /** 每日星星上限（0表示不限制） */
  MAX_DAILY_STARS: 60,

  /** 是否在达到上限时显示提示 */
  SHOW_LIMIT_WARNING: false,

  /** 任务定义 - 按时间段分组 */
  DAILY_TASKS: {
    // 🏠 早晨任务组 (07:00-08:00)
    morning: {
      name: '早晨时光',
      icon: '🌅',
      tasks: [
        { id: 'morning_wakeup', name: '按时起床', icon: '⏰', description: '07:15 准时起床穿衣整理', reward: 2, timeTip: '3分钟内完成' },
        { id: 'morning_wash', name: '刷牙洗脸', icon: '🪥', description: '认真刷牙，洗脸', reward: 1, timeTip: '' },
        { id: 'morning_breakfast', name: '吃早餐', icon: '🥣', description: '15分钟内吃完早餐，涂脸D3', reward: 2, timeTip: '15分钟内' },
        { id: 'morning_leave', name: '准时出门', icon: '🚪', description: '07:45 准时出门，带水杯，不迟到', reward: 2, timeTip: '检查：水杯、书包' }
      ]
    },

    // 🏫 上午任务组 (08:00-12:00)
    forenoon: {
      name: '校园上午',
      icon: '🏫',
      tasks: [
        { id: 'morning_reading', name: '认真晨读', icon: '📖', description: '08:00 开始晨读，认真专注', reward: 2, timeTip: '' },
        { id: 'class_attention', name: '专心听讲', icon: '👀', description: '上课专心听讲，不走神', reward: 3, timeTip: '' },
        { id: 'morning_exercise', name: '课间操认真', icon: '🧘', description: '课间操动作到位', reward: 2, timeTip: '' },
        { id: 'class_participate', name: '积极发言', icon: '✋', description: '课堂举手发言积极', reward: 2, timeTip: '至少举手1次' }
      ]
    },

    // 🍚 中午任务组 (11:50-14:00)
    noon: {
      name: '午间时光',
      icon: '☀️',
      tasks: [
        { id: 'noon_school_out', name: '准时出校门', icon: '🏃', description: '11:50 准时出校门，带好水杯', reward: 1, timeTip: '' },
        { id: 'noon_lunch', name: '吃午餐', icon: '🍚', description: '20分钟内吃完午餐', reward: 2, timeTip: '20分钟内' },
        { id: 'noon_brush', name: '漱口剔牙', icon: '🦷', description: '12:25 漱口剔牙', reward: 1, timeTip: '' },
        { id: 'noon_nap', name: '午休入睡', icon: '😴', description: '12:30 安静午休入睡', reward: 2, timeTip: '' },
        { id: 'noon_wakeup', name: '准时起床', icon: '🌞', description: '13:50 准时起床穿衣', reward: 2, timeTip: '3分钟内' },
        { id: 'noon_back_school', name: '中午不迟到', icon: '🎒', description: '13:55 准时到校', reward: 1, timeTip: '' }
      ]
    },

    // 📚 下午任务组 (14:10-17:50)
    afternoon: {
      name: '校园下午',
      icon: '📚',
      tasks: [
        { id: 'afternoon_class', name: '认真上课', icon: '📝', description: '下午认真上课', reward: 3, timeTip: '' },
        { id: 'afternoon_participate', name: '积极发言', icon: '✋', description: '课堂发言积极', reward: 2, timeTip: '' },
        { id: 'homework_write', name: '认真写作业', icon: '✏️', description: '认真抄写作业，字迹工整', reward: 3, timeTip: '检查字迹' },
        { id: 'afternoon_out', name: '准时出校门', icon: '🎒', description: '17:50 准时出校门', reward: 2, timeTip: '检查：衣服、水杯、书包' }
      ]
    },

    // 🏠 放学后任务组 (18:00-20:30)
    afterSchool: {
      name: '放学时光',
      icon: '🏠',
      tasks: [
        { id: 'after_jump_rope', name: '跳绳运动', icon: '🪢', description: '跳绳500下', reward: 2, timeTip: '500次' },
        { id: 'after_dinner', name: '吃晚餐', icon: '🍜', description: '20分钟内吃完晚餐', reward: 2, timeTip: '20分钟内' },
        { id: 'after_homework', name: '完成作业', icon: '📚', description: '写作业60分钟', reward: 4, timeTip: '60分钟专注' },
        { id: 'after_reading', name: '阅读时间', icon: '📖', description: '阅读30分钟', reward: 2, timeTip: '30分钟' }
      ]
    },

    // 🌙 晚间任务组 (21:00-21:20)
    evening: {
      name: '晚间时光',
      icon: '🌙',
      tasks: [
        { id: 'evening_pack', name: '整理书包', icon: '🎒', description: '整理明天书包', reward: 2, timeTip: '检查：课本、作业、物品' },
        { id: 'evening_wash', name: '刷牙洗澡', icon: '🛁', description: '刷牙洗澡', reward: 2, timeTip: '' },
        { id: 'evening_bed', name: '准时上床', icon: '🛏️', description: '21:20 准时上床', reward: 2, timeTip: '' }
      ]
    }
  },

  /** 🎖️ 特别加分任务（可重复完成） */
  BONUS_TASKS: [
    { id: 'bonus_piano', name: '练习钢琴', icon: '🎹', description: '每周练习钢琴1个小时', reward: 5, unit: '次', maxPerDay: 1, category: 'music' },
    { id: 'bonus_wushu_daily', name: '武术基本功', icon: '🥋', description: '每天坚持武术基本功练习', reward: 3, unit: '次', maxPerDay: 1, category: 'wushu' },
    { id: 'bonus_wushu_class', name: '武术课到位', icon: '⚡', description: '武术课动作执行到位', reward: 5, unit: '次', maxPerDay: 2, category: 'wushu' },
    { id: 'bonus_help_classmate', name: '帮助同学', icon: '🤝', description: '帮助同学', reward: 3, unit: '次', maxPerDay: 2, category: 'social' },
    { id: 'bonus_housework', name: '帮助做家务', icon: '🧹', description: '帮助做家务', reward: 2, unit: '次', maxPerDay: 1, category: 'home' },
    { id: 'bonus_duty', name: '班级值日', icon: '🧹', description: '班级值日认真', reward: 3, unit: '次', maxPerDay: 1, category: 'duty' },
    { id: 'bonus_award', name: '获得奖项', icon: '🏆', description: '获得学校奖项', reward: 10, unit: '次', maxPerDay: 3, category: 'award' }
  ],

  /**
   * 从存储加载自定义配置
   * @returns {void}
   */
  loadCustomConfig() {
    try {
      const customConfig = localStorage.getItem('xiuyi_customConfig');
      if (customConfig) {
        const config = JSON.parse(customConfig);

        // 添加自定义任务到放学后任务组
        if (config.customTasks && config.customTasks.length > 0) {
          const customTaskObjects = config.customTasks.map(task => ({
            id: task.id || 'custom_' + Date.now(),
            name: task.name,
            icon: task.icon || '⭐',
            description: task.description || task.name,
            reward: task.reward || 2,
            timeTip: '',
            isCustom: true
          }));

          // 如果已有自定义任务组，则追加，否则创建
          if (this.DAILY_TASKS.afterSchool) {
            this.DAILY_TASKS.afterSchool.tasks = [
              ...this.DAILY_TASKS.afterSchool.tasks.filter(t => !t.isCustom),
              ...customTaskObjects
            ];
          }
        }
      }
    } catch (e) {
      console.error('加载自定义配置失败:', e);
    }
  },

  /**
   * 重置为默认配置
   * @returns {void}
   */
  resetToDefault() {
    localStorage.removeItem('xiuyi_customConfig');
    location.reload();
  }
};

// 加载自定义配置
CONFIG.loadCustomConfig();

// 导出到全局
window.CONFIG = CONFIG;