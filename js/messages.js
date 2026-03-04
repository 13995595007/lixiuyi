/**
 * 消息常量配置
 * 集中管理所有用户可见的文本消息
 */

const Messages = {
  // 任务相关
  TASK: {
    ALREADY_COMPLETED: '今天已完成过这个任务啦！',
    ALREADY_COMPLETED_LIMIT: (taskName, limit) => `今天${taskName}已经完成${limit}次了，明天再来吧！`,
    NOT_EXIST: '任务不存在',
    DAILY_LIMIT_REACHED: '今日星星已达上限，明天再来吧！'
  },

  // 成就相关
  ACHIEVEMENT: {
    FIRST_STAR: '太棒了！获得了第一颗成长星！',
    STARS_10: '太厉害了！已经收集10颗星了！',
    STARS_50: '闪闪发光！50颗星达成！',
    STARS_100: '星辰大海！100颗星超级厉害！',
    STREAK_3: '太有毅力了！连续3天坚持！',
    STREAK_7: '一周达人！整整7天每天都完成！',
    STREAK_14: '双周冠军！两周每天都坚持！',
    STREAK_30: '月度之星！整整一个月每天完成！',
    PIANO: '钢琴小演奏家！琴技进步啦！',
    WUSHU: '武术小高手！身体越来越棒！',
    EXERCISE: '运动健将！身体倍儿棒！',
    HELP: '热心小帮手！同学们都喜欢！',
    HOMEWORK: '字迹工整！作业像印刷的一样！',
    DUTY: '值日小能手！班级干净整洁！',
    AWARD: '首次获奖！太骄傲了！',
    DEFAULT_UNLOCK: '太棒了！获得了新成就！'
  },

  // 关卡相关
  LEVEL: {
    DEFAULT_UNLOCK: '新关卡解锁！继续加油！'
  },

  // 提示信息
  TOAST: {
    REFRESHED: '已刷新',
    REPORT_COPIED: '报告已复制到剪贴板！',
    COPY_SUCCESS: '复制成功！'
  },

  // 欢迎语
  GREETING: {
    MORNING: '早上好，休一！',
    AFTERNOON: '下午好，休一！',
    EVENING: '晚上好，休一！'
  }
};

// 导出到全局
window.Messages = Messages;