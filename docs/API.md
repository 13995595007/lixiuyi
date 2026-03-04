# 休一成长小助手 - API 接口文档

本文档描述各模块的公共 API 接口。

## 目录
- [CONSTANTS 模块](#constants-模块)
- [CONFIG 模块](#config-模块)
- [Storage 模块](#storage-模块)
- [TaskGroups 模块](#taskgroups-模块)
- [Tasks 模块](#tasks-模块)
- [Rewards 模块](#rewards-模块)
- [App 模块](#app-模块)

---

## CONSTANTS 模块

集中管理硬编码常量。

### 常量

| 常量名 | 类型 | 说明 |
|--------|------|------|
| `STORAGE_PREFIX` | string | 存储键名前缀 `'xiuyi_'` |
| `MAX_DAILY_STARS` | number | 每日星星上限 (60) |
| `MIN_REWARD` | number | 最小奖励值 (1) |
| `MAX_REWARD_PER_TASK` | number | 单任务最大奖励 (20) |
| `WEEKLY_STARS_FOR_REWARD_START` | number | 周总分奖励起始阈值 (200) |
| `STREAK_CHECK_DAYS` | number | 连续打卡检查天数 (60) |
| `COMPLETED_TASK_KEEP_DAYS` | number | 完成任务记录保留天数 (30) |
| `DEFAULT_STEP_COUNT` | number | 默认步数 (20) |
| `ANIMATION_DURATION_MS` | number | 默认动画持续时间 (600ms) |
| `LEVEL_COUNT` | number | 关卡总数 (9) |
| `CIRCLE_RADIUS` | number | 进度环半径 (45) |
| `CIRCLE_CIRCUMFERENCE` | number | 进度环周长 |
| `CONFETTI_COLORS` | array | 彩带颜色数组 |

### 方法

#### `getStorageKey(key)`
获取完整的存储键名。

**参数**
- `key` (string): 键名后缀

**返回值**
- (string): 完整键名，如 `'xiuyi_tasks'`

---

## CONFIG 模块

任务配置管理。

### 属性

| 属性名 | 类型 | 说明 |
|--------|------|------|
| `MAX_DAILY_STARS` | number | 每日星星上限（0=不限制） |
| `SHOW_LIMIT_WARNING` | boolean | 是否在达到上限时显示提示 |
| `DAILY_TASKS` | object | 每日任务定义（按时间段分组） |
| `BONUS_TASKS` | array | 特别加分任务列表 |

### 方法

#### `loadCustomConfig()`
从本地存储加载自定义配置，合并到默认配置中。

**返回值**
- (void)

#### `resetToDefault()`
重置为默认配置，移除自定义配置并刷新页面。

**返回值**
- (void)

---

## Storage 模块

本地存储管理，使用 LocalStorage 实现数据持久化。

### 属性

#### `KEYS`
存储键名映射对象：

| 键名 | 说明 |
|------|------|
| `TASKS` | 任务列表 |
| `STAR_COUNT` | 累计星星数 |
| `TODAY_STARS` | 今日星星数 |
| `LAST_LOGIN_DATE` | 最后登录日期 |
| `COMPLETED_TASKS` | 已完成任务记录 |
| `WEEKLY_DATA` | 本周数据 |
| `UNLOCKED_ACHIEVEMENTS` | 已解锁成就 |
| `UNLOCKED_LEVELS` | 已解锁关卡 |
| `USER_SETTINGS` | 用户设置 |
| `KID_INFO` | 小朋友信息 |

### 方法

#### 基础存储操作

##### `save(key, data) 保存数据到本地存储`

**参数**
- `key` (string): 存储键名
- `data` (any): 要保存的数据

**返回值**
- (boolean): 保存是否成功

##### `load(key, defaultValue)`
从本地存储读取数据。

**参数**
- `key` (string): 存储键名
- `defaultValue` (any, optional): 默认值，默认为 `null`

**返回值**
- (any): 读取的数据或默认值

##### `remove(key)`
删除本地存储数据。

**参数**
- `key` (string): 存储键名

**返回值**
- (boolean): 操作是否成功

##### `clearAll()`
清空所有应用数据（通过预定义的 KEYS）。

**返回值**
- (void)

---

#### 星星管理

##### `getStarCount()`
获取累计星星总数。

**返回值**
- (number): 累计星星数

##### `setStarCount(count)`
设置累计星星总数。

**参数**
- `count` (number): 星星数量

**返回值**
- (boolean): 保存是否成功

##### `addStars(amount)`
增加累计星星。

**参数**
- `amount` (number): 增加数量

**返回值**
- (boolean): 保存是否成功

##### `deductStars(amount)`
减少星星（不低于0）。

**参数**
- `amount` (number): 减少数量

**返回值**
- (boolean): 保存是否成功

##### `getTodayStars()`
获取今日星星。

**返回值**
- (number): 今日星星数

##### `setTodayStars(count)`
设置今日星星（通常用于重置）。

**参数**
- `count` (number): 星星数量

**返回值**
- (boolean): 保存是否成功

##### `addTodayStars(amount)`
增加今日星星（带每日重置检查）。

**参数**
- `amount` (number): 增加数量

**返回值**
- (boolean): 保存是否成功

**说明**
- 如果检测到新的一天，会自动重置今日星星为0

---

#### 日期相关

##### `getTodayDate()`
获取当前日期字符串（格式：`YYYY-MM-DD`）。

**返回值**
- (string): 日期字符串

##### `isFirstOpenToday()`
检查是否是今天首次打开应用。

**返回值**
- (boolean): 是否首次打开

##### `recordLogin()`
记录今日登录。

**返回值**
- (void)

##### `isMonday()`
检查今天是否是周一。

**返回值**
- (boolean): 是否周一

---

#### 任务管理

##### `getTasks()`
获取任务列表。

**返回值**
- (array): 任务数组

##### `saveTasks(tasks)`
保存任务列表。

**参数**
- `tasks` (array): 任务数组

**返回值**
- (boolean): 保存是否成功

##### `getCompletedTasks()`
获取已完成的任务记录。

**返回值**
- (array): 已完成任务记录数组

##### `saveCompletedTasks(tasks)`
保存已完成任务列表。

**参数**
- `tasks` (array): 已完成任务数组

**返回值**
- (boolean): 保存是否成功

##### `addCompletedTask(task)`
添加完成记录（自动清理30天前的记录）。

**参数**
- `task` (object): 任务对象

**返回值**
- (boolean): 保存是否成功

---

#### 周数据管理

##### `getWeeklyData()`
获取本周数据（每日星星记录）。

**返回值**
- (object): `{ "2024-01-15": 50, "2024-01-16": 45 }`

##### `updateWeeklyData(date, stars)`
更新指定日期的星星数。

**参数**
- `date` (string): 日期字符串（YYYY-MM-DD）
- `stars` (number): 星星数

**返回值**
- (boolean): 保存是否成功

##### `getWeeklyTotal()`
获取本周总星星数。

**返回值**
- (number): 本周总星星数

---

#### 重置管理

##### `checkWeeklyReset()`
检查是否需要每周清零（周一且未清零过）。

**返回值**
- (boolean): 是否执行了清零

##### `performWeeklyReset(today)`
执行每周清零。

**参数**
- `today` (string): 今天日期

**返回值**
- (void)

##### `resetTodayTasksOnly()`
重置今日任务状态（保留累计数据）。

**返回值**
- (void)

##### `resetWeeklyData()`
重置每周数据（保留累计星星和成就）。

**返回值**
- (void)

##### `clearAllData()`
完全清空所有数据（谨慎使用）。

**返回值**
- (void)

---

#### 成就/关卡

##### `getUnlockedAchievements()`
获取已解锁成就ID列表。

**返回值**
- (array): 已解锁成就ID数组

##### `unlockAchievement(achievementId)`
解锁成就（不重复解锁）。

**参数**
- `achievementId` (string): 成就ID

**返回值**
- (boolean): 是否是新解锁

##### `getUnlockedLevels()`
获取已解锁关卡ID列表。

**返回值**
- (array): 已解锁关卡ID数组

##### `unlockLevel(levelId)`
解锁关卡（不重复解锁）。

**参数**
- `levelId` (number): 关卡ID

**返回值**
- (boolean): 是否是新解锁

---

#### 用户信息

##### `saveKidInfo(info)`
保存小朋友信息。

**参数**
- `info` (object): `{ name?, school?, grade? }`

**返回值**
- (boolean): 保存是否成功

##### `getKidInfo()`
获取小朋友信息。

**返回值**
- (object): `{ name, school, grade }`

---

#### 设置

##### `saveSettings(settings)`
保存用户设置。

**参数**
- `settings` (object): 设置对象

**返回值**
- (boolean): 保存是否成功

##### `loadSettings()`
加载用户设置。

**返回值**
- (object): 用户设置

---

## TaskGroups 模块

任务组工具函数，提供任务和任务组的查询功能。

### 方法

#### `getGroups()`
获取所有任务组。

**返回值**
- (array): 任务组数组，每项包含 `key`, `name`, `icon`, `tasks`, `totalReward`

#### `getGroup(key)`
获取指定任务组。

**参数**
- `key` (string): 任务组key（如 `'morning'`）

**返回值**
- (object|undefined): 任务组对象

#### `getTask(groupKey, taskId)`
获取指定任务。

**参数**
- `groupKey` (string): 任务组key
- `taskId` (string): 任务ID

**返回值**
- (object|undefined): 任务对象

#### `getBonusTasks()`
获取所有加分任务。

**返回值**
- (array): 加分任务数组

#### `getBonusTask(taskId)`
获取指定加分任务。

**参数**
- `taskId` (string): 任务ID

**返回值**
- (object|undefined): 加分任务对象

---

## Tasks 模块

任务管理器，处理任务状态和完成逻辑。

### 属性

| 属性名 | 类型 | 说明 |
|--------|------|------|
| `customTasks` | array | 自定义任务列表 |

### 方法

#### `init()`
初始化 - 从存储加载自定义任务。

**返回值**
- (void)

#### `getDailyTasks()`
获取每日任务（带完成状态）。

**返回值**
- (object): 按组分组的任务对象

**示例返回值**
```javascript
{
  morning: {
    name: '早晨时光',
    icon: '🌅',
    tasks: [
      { id: 'morning_wakeup', name: '按时起床', completed: true, ... },
      // ...
    ]
  },
  // ...
}
```

#### `getBonusTasksWithStatus()`
获取加分任务（带今日完成次数）。

**返回值**
- (array): 加分任务数组，每项包含 `completedCount`

#### `getAllStats()`
获取所有统计数据。

**返回值**
- (object):
  - `totalDailyTasks`: 每日任务总数
  - `completedDailyTasks`: 已完成任务数
  - `totalDailyReward`: 总奖励
  - `todayStars`: 今日星星
  - `totalStars`: 累计星星
  - `weeklyStars`: 本周星星
  - `completionRate`: 完成率百分比

#### `completeTask(taskType, taskId)`
完成单个任务。

**参数**
- `taskType` (string): 任务类型 `'bonus'` 或组key（如 `'morning'`）
- `taskId` (string): 任务ID

**返回值**
- (object):
  - `success`: boolean - 是否成功
  - `reward`: number - 实际获得的奖励
  - `message`: string - 消息提示
  - `totalStars`: number - 累计星星
  - `todayStars`: number - 今日星星

#### `getTodayProgress()`
获取今日各组完成进度。

**返回值**
- (object): 按组key分组的进度 `{ morning: { completed: 2, total: 4, percentage: 50 } }`

#### `getCompletionPercentage()`
获取整体完成百分比。

**返回值**
- (number): 0-100

#### `getSimplifiedTasks()`
获取简化的任务数据（用于渲染）。

**返回值**
- (object):
  - `groups`: 任务组数组（带进度）
  - `bonusTasks`: 加分任务数组
  - `totalTasks`: 总任务数
  - `completedTasks`: 已完成任务数

#### `resetTodayTasks()`
重置今日星星为0。

**返回值**
- (void)

---

## Rewards 模块

奖励系统，管理关卡和成就。

### 属性

| 属性名 | 类型 | 说明 |
|--------|------|------|
| `LEVELS` | array | 关卡定义数组 |
| `ACHIEVEMENTS` | array | 成就定义数组 |
| `pendingUnlock` | object\|null | 待显示的解锁通知 |

### 方法

#### 关卡相关

##### `getAllLevels()`
获取所有关卡状态。

**返回值**
- (array): 关卡数组，每项包含 `unlocked`, `current`, `progress`, `starsNeeded`

##### `getCurrentLevel(weeklyStars)`
根据周总分获取当前关卡。

**参数**
- `weeklyStars` (number): 周总分

**返回值**
- (number): 当前关卡ID

##### `getLevelProgressPercentage()`
获取关卡整体进度百分比。

**返回值**
- (number): 0-100

##### `getLevelProgress(level, weeklyStars)`
获取单个关卡进度。

**参数**
- `level` (object): 关卡对象
- `weeklyStars` (number): 周总分

**返回值**
- (number): 0-100

##### `checkLevels(weeklyStars)`
检查并解锁关卡。

**参数**
- `weeklyStars` (number): 周总分

**返回值**
- (boolean): 是否解锁了新关卡

##### `getLevelDisplayName()`
获取当前关卡显示信息。

**返回值**
- (object): `{ name, icon, color, description }`

##### `updateLevelReward(levelId, reward)`
更新关卡奖励（内存中）。

**参数**
- `levelId` (number): 关卡ID
- `reward` (string): 奖励内容

**返回值**
- (void)

---

#### 成就相关

##### `getAllAchievements()`
获取所有成就状态。

**返回值**
- (array): 成就数组，每项包含 `unlocked`, `progress`

##### `checkAchievements(totalStars)`
检查并解锁成就。

**参数**
- `totalStars` (number): 累计星星

**返回值**
- (boolean): 是否解锁了新成就

##### `getAchievementProgress(achievement, totalStars)`
获取成就进度。

**参数**
- `achievement` (object): 成就对象
- `totalStars` (number): 累计星星

**返回值**
- (number): 0-100

##### `getStreakProgress(targetDays)`
获取连续完成任务天数进度。

**参数**
- `targetDays` (number): 目标天数

**返回值**
- (number): 0-100

##### `getCategoryProgress(category, target)`
获取分类任务完成进度。

**参数**
- `category` (string): 类别
- `target` (number): 目标次数

**返回值**
- (number): 0-100

##### `getWushuStreakProgress(targetDays)`
获取武术连续练习进度。

**参数**
- `targetDays` (number): 目标天数

**返回值**
- (number): 0-100

##### `getAwardProgress()`
获取获奖状态进度。

**返回值**
- (number): 0 或 100

##### `shouldUnlockAchievement(achievement, totalStars)`
判断是否应该解锁成就。

**参数**
- `achievement` (object): 成就对象
- `totalStars` (number): 累计星星

**返回值**
- (boolean): 是否应该解锁

---

#### 通知相关

##### `getPendingUnlock()`
获取待显示的解锁通知（消费性调用）。

**返回值**
- (object\|null): `{ type, data }` 或 null

---

#### 报告相关

##### `generateWeeklyReport()`
生成周报数据。

**返回值**
- (object):
  - `chartData`: 每日数据数组
  - `totalStars`: 本周总星星
  - `daysWithTasks`: 有任务的天数
  - `bestDay`: 最佳表现日
  - `totalAchievements`: 成就总数
  - `weeklyTotal`: 周总分
  - `currentLevel`: 当前关卡
  - `currentLevelInfo`: 当前关卡信息

---

#### 配置相关

##### `loadCustomRewards()`
从存储加载自定义关卡奖励。

**返回值**
- (void)

---

## App 模块

主应用逻辑，处理 UI 交互、动画和视图更新。

### 属性

| 属性名 | 类型 | 说明 |
|--------|------|------|
| `currentTab` | string | 当前显示的标签页ID |
| `confettiColors` | array | 庆祝动画的彩带颜色 |

### 方法

#### 初始化

##### `init()`
初始化应用。

**返回值**
- (void)

**操作**
- 绑定事件
- 更新UI
- 检查首次打开
- 检查待解锁通知
- 添加页面动画
- 更新关卡徽章
- 检查每周重置

##### `bindEvents()`
绑定所有UI事件。

**返回值**
- (void)

##### `checkFirstOpen()`
检查今日首次打开，显示欢迎动画。

**返回值**
- (void)

##### `addPageAnimations()`
添加页面载入动画。

**返回值**
- (void)

---

#### 标签页

##### `switchTab(btn)`
切换标签页。

**参数**
- `btn` (HTMLElement): 点击的标签按钮

**返回值**
- (void)

---

#### 任务渲染

##### `renderTodayTasks()`
渲染今日任务页面。

**返回值**
- (void)

##### `renderBonusTasks()`
渲染加分任务页面。

**返回值**
- (void)

##### `toggleGroup(groupKey)`
切换任务组展开/收起。

**参数**
- `groupKey` (string): 任务组key

**返回值**
- (void)

##### `createTaskCard(task, groupKey)`
创建任务卡片HTML。

**参数**
- `task` (object): 任务对象
- `groupKey` (string): 任务组key

**返回值**
- (string): HTML 字符串

##### `createBonusCard(task)`
创建加分任务卡片HTML。

**参数**
- `task` (object): 任务对象

**返回值**
- (string): HTML 字符串

---

#### 任务完成

##### `completeTask(groupKey, taskId)`
完成单个任务。

**参数**
- `groupKey` (string): 任务组key
- `taskId` (string): 任务ID

**返回值**
- (void)

##### `showTaskDetail(groupKey, taskId)`
显示任务详情弹窗。

**参数**
- `groupKey` (string): 任务组key
- `taskId` (string): 任务ID

**返回值**
- (void)

##### `confirmCompleteTask(groupKey, taskId)`
确认完成任务（从弹窗）。

**参数**
- `groupKey` (string): 任务组key
- `taskId` (string): 任务ID

**返回值**
- (void)

##### `completeBonusTask(taskId)`
完成加分任务。

**参数**
- `taskId` (string): 任务ID

**返回值**
- (void)

---

#### 关卡和成就

##### `renderLevels()`
渲染关卡页面。

**返回值**
- (void)

##### `createLevelCard(level)`
创建关卡卡片HTML。

**参数**
- `level` (object): 关卡对象

**返回值**
- (string): HTML 字符串

##### `renderAchievements()`
渲染成就页面。

**返回值**
- (void)

##### `createAchievementCard(achievement, isUnlocked)`
创建成就卡片HTML。

**参数**
- `achievement` (object): 成就对象
- `isUnlocked` (boolean): 是否已解锁

**返回值**
- (string): HTML 字符串

---

#### 报告

##### `renderReport()`
渲染报告页面。

**返回值**
- (void)

##### `generateReport()`
生成分享报告文本并复制到剪贴板。

**返回值**
- (void)

##### `showReportModal(text)`
显示报告弹窗。

**参数**
- `text` (string): 报告内容

**返回值**
- (void)

---

#### 进度和统计

##### `updateUI()`
更新所有UI。

**返回值**
- (void)

##### `updateStarCount()`
更新星星计数显示。

**返回值**
- (void)

##### `updateProgressRing()`
更新进度环显示。

**返回值**
- (void)

##### `renderGoalBanner()`
渲染激励目标横幅。

**返回值**
- (void)

##### `updateLevelBadge()`
更新关卡徽章。

**返回值**
- (void)

---

#### 解锁相关

##### `checkPendingUnlocks()`
检查并显示待解锁通知。

**返回值**
- (void)

##### `showUnlockModal(unlock)`
显示解锁弹窗。

**参数**
- `unlock` (object): 解锁对象 `{ type, data }`

**返回值**
- (void)

##### `showAchievementUnlock(achievement)`
显示成就解锁弹窗。

**参数**
- `achievement` (object): 成就对象

**返回值**
- (void)

##### `showLevelUnlock(level)`
显示关卡解锁弹窗。

**参数**
- `level` (object): 关卡对象

**返回值**
- (void)

---

#### 动画

##### `playStarAnimation(count)`
播放星星飞入动画。

**参数**
- `count` (number): 星星数量

**返回值**
- (void)

##### `animateStarCount(from, to)`
播放星星计数增加动画。

**参数**
- `from` (number): 起始值
- `to` (number): 结束值

**返回值**
- (void)

##### `playCelebrationAnimation()`
播放庆祝动画（彩带）。

**返回值**
- (void)

##### `showWelcomeAnimation()`
播放欢迎动画。

**返回值**
- (void)

---

#### 设置

##### `renderSettings()`
渲染设置页面。

**返回值**
- (void)

##### `renderCustomTaskEdit()`
渲染自定义任务编辑区域。

**返回值**
- (string): HTML 字符串

##### `renderLevelRewardEdit()`
渲染关卡奖励编辑区域。

**返回值**
- (string): HTML 字符串

##### `addCustomTask()`
添加自定义任务。

**返回值**
- (void)

##### `deleteCustomTask(index)`
删除自定义任务。

**参数**
- `index` (number): 任务索引

**返回值**
- (void)

##### `toggleAddTaskForm()`
切换添加任务表单显示。

**返回值**
- (void)

##### `saveLevelReward(levelId, reward)`
保存关卡奖励。

**参数**
- `levelId` (number): 关卡ID
- `reward` (string): 奖励内容

**返回值**
- (void)

##### `saveKidInfo()`
保存小朋友信息。

**返回值**
- (void)

##### `updateGreeting(name)`
更新问候语。

**参数**
- `name` (string): 姓名

**返回值**
- (void)

---

#### 数据管理

##### `confirmResetToday()`
确认重置今日任务。

**返回值**
- (void)

##### `confirmResetWeekly()`
确认重置每周数据。

**返回值**
- (void)

##### `confirmClearAll()`
确认清空所有数据。

**返回值**
- (void)

---

#### 弹窗

##### `openModal()`
打开弹窗。

**返回值**
- (void)

##### `closeModal()`
关闭弹窗。

**返回值**
- (void)

---

#### 其他

##### `checkWeeklyReset()`
检查并处理每周重置。

**返回值**
- (void)

##### `showToast(message)`
显示提示消息。

**参数**
- `message` (string): 消息内容

**返回值**
- (void)