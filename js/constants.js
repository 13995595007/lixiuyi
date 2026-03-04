/**
 * 休一成长小助手 - 常量定义
 * 集中管理所有硬编码值，便于维护和调整
 */

// ========================================
// Storage 键名前缀
// ========================================
const STORAGE_PREFIX = 'xiuyi_';

// ========================================
// 星星系统常量
// ========================================
const STAR_CONSTANTS = {
  /** 每日星星上限 (0=不限制) */
  MAX_DAILY_STARS: 60,
  /** 最小奖励值 */
  MIN_REWARD: 1,
  /** 单任务最大奖励 */
  MAX_REWARD_PER_TASK: 20,
  /** 周总分奖励阈值起始值 */
  WEEKLY_STARS_FOR_REWARD_START: 200
};

// ========================================
// 时间相关常量
// ========================================
const TIME_CONSTANTS = {
  /** 连续打卡检查天数 */
  STREAK_CHECK_DAYS: 60,
  /** 已完成任务记录保留天数 */
  COMPLETED_TASK_KEEP_DAYS: 30,
  /** 默认步数（预留） */
  DEFAULT_STEP_COUNT: 20,
  /** 默认动画持续时间（毫秒） */
  ANIMATION_DURATION_MS: 600
};

// ========================================
// 关卡系统常量
// ========================================
const LEVEL_CONSTANTS = {
  /** 关卡总数 */
  LEVEL_COUNT: 9
};

// ========================================
// UI 相关常量
// ========================================
const UI_CONSTANTS = {
  /** 进度环半径（像素） */
  CIRCLE_RADIUS: 45,
  /** 进度环周长（2 * π * r） */
  CIRCLE_CIRCUMFERENCE: 2 * Math.PI * 45,
  /** 彩带颜色配置 */
  CONFETTI_COLORS: [
    '#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1',
    '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8',
    '#F7DC6F', '#BB8FCE', '#85C1E9', '#F8B500'
  ],
  /** 星星飞入动画间隔（毫秒） */
  STAR_ANIMATION_INTERVAL_MS: 120,
  /** 彩带动画间隔（毫秒） */
  CONFETTI_ANIMATION_INTERVAL_MS: 40,
  /** 彩带总数 */
  CONFETTI_COUNT: 60,
  /** 星星计数动画步数 */
  STAR_COUNT_ANIMATION_STEPS: 20
};

// ========================================
// 默认用户信息
// ========================================
const DEFAULT_KID_INFO = {
  name: '休一',
  school: '晋光小学',
  grade: '一年级'
};

// ========================================
// 导出汇总
// ========================================
const CONSTANTS = {
  // 分类导出，便于按需引用
  STORAGE_PREFIX,
  ...STAR_CONSTANTS,
  ...TIME_CONSTANTS,
  ...LEVEL_CONSTANTS,
  ...UI_CONSTANTS,
  ...DEFAULT_KID_INFO,

  // 便捷方法：获取存储键名
  getStorageKey(key) {
    return `${STORAGE_PREFIX}${key}`;
  }
};

// 导出到全局
window.CONSTANTS = CONSTANTS;