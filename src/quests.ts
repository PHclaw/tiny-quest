export interface Quest {
  id: string
  title: string
  desc: string
  duration: number // seconds
  energy: 1 | 2 | 3
  category: QuestCategory
  emoji: string
}

export type QuestCategory = 'social' | 'learning' | 'creative' | 'physical' | 'mindful'

export const QUEST_TEMPLATES: Quest[] = [
  // 社交
  { id: 'smile-stranger', title: '微笑挑战', desc: '对3个陌生人微笑', duration: 180, energy: 1, category: 'social', emoji: '😊' },
  { id: 'compliment', title: '真诚赞美', desc: '夸一个朋友具体优点', duration: 120, energy: 1, category: 'social', emoji: '💬' },
  { id: 'reconnect', title: '重新联系', desc: '给久未联系的人发条消息', duration: 120, energy: 2, category: 'social', emoji: '📱' },
  { id: 'introduce', title: '介绍自己', desc: '向2个新同事介绍自己', duration: 180, energy: 1, category: 'social', emoji: '🤝' },
  { id: 'thank-you', title: '表达感谢', desc: '对帮助过你的人说谢谢', duration: 60, energy: 1, category: 'social', emoji: '🙏' },

  // 学习
  { id: 'word記憶', title: '单词突击', desc: '背5个新单词并造句', duration: 180, energy: 2, category: 'learning', emoji: '📖' },
  { id: 'listen-podcast', title: '听一集播客', desc: '完整听一集播客（任何主题）', duration: 1800, energy: 1, category: 'learning', emoji: '🎧' },
  { id: 'read-wiki', title: '读一个词条', desc: '随机读一个维基词条', duration: 300, energy: 1, category: 'learning', emoji: '🔍' },
  { id: 'teach-concept', title: '教就是学', desc: '向别人解释一个你懂的知识点', duration: 300, energy: 2, category: 'learning', emoji: '🧑‍🏫' },
  { id: 'learn-fact', title: '学一个冷知识', desc: '查一个感兴趣领域的冷知识', duration: 180, energy: 1, category: 'learning', emoji: '🧠' },

  // 创意
  { id: 'sketch', title: '随手画', desc: '画一幅简笔画（任何东西）', duration: 180, energy: 2, category: 'creative', emoji: '✏️' },
  { id: 'write-haiku', title: '写一首俳句', desc: '写一首17字日语俳句风格的诗', duration: 120, energy: 1, category: 'creative', emoji: '🖋️' },
  { id: 'photograph', title: '拍一张照', desc: '用手机拍一张有意义的照片', duration: 120, energy: 1, category: 'creative', emoji: '📷' },
  { id: 'remix-lyrics', title: '改编歌词', desc: '把一首歌歌词改一个词', duration: 180, energy: 2, category: 'creative', emoji: '🎤' },
  { id: 'name-it', title: '取名游戏', desc: '给一个随机物品取3个有趣名字', duration: 120, energy: 1, category: 'creative', emoji: '✍️' },

  // 身体
  { id: 'stretch', title: '拉伸一下', desc: '站起来拉伸全身60秒', duration: 60, energy: 1, category: 'physical', emoji: '🧘' },
  { id: '10-pushups', title: '10个俯卧撑', desc: '做10个标准俯卧撑', duration: 60, energy: 2, category: 'physical', emoji: '💪' },
  { id: 'dance-party', title: '舞蹈派对', desc: '放一首喜欢的歌，跟着跳完', duration: 240, energy: 2, category: 'physical', emoji: '💃' },
  { id: 'walk-minutes', title: '快走5分钟', desc: '到外面快走至少5分钟', duration: 300, energy: 2, category: 'physical', emoji: '🚶' },
  { id: 'posture-check', title: '姿势矫正', desc: '调整坐姿/站姿，保持5分钟', duration: 300, energy: 1, category: 'physical', emoji: '🚴' },

  // 内心
  { id: 'breathe', title: '呼吸冥想', desc: '深呼吸10次，专注呼气', duration: 120, energy: 1, category: 'mindful', emoji: '🌬️' },
  { id: 'gratitude', title: '感恩清单', desc: '写下3件今天感激的事', duration: 180, energy: 1, category: 'mindful', emoji: '💜' },
  { id: 'future-letter', title: '给未来的信', desc: '写一句给1个月后自己的话', duration: 180, energy: 2, category: 'mindful', emoji: '📧' },
  { id: 'let-go', title: '放下执念', desc: '想一件纠结的事，写下来然后划掉', duration: 180, energy: 2, category: 'mindful', emoji: '🪶' },
  { id: 'visualize', title: '冥想5分钟', desc: '闭眼想象理想的一天', duration: 300, energy: 1, category: 'mindful', emoji: '🌙' },
]

export const CATEGORY_LABELS: Record<QuestCategory, string> = {
  social: '🤝 社交',
  learning: '📚 学习',
  creative: '🎨 创意',
  physical: '🏃 身体',
  mindful: '🧘 内心',
}

export const CATEGORY_COLORS: Record<QuestCategory, string> = {
  social: 'from-blue-500 to-cyan-500',
  learning: 'from-yellow-500 to-orange-500',
  creative: 'from-pink-500 to-rose-500',
  physical: 'from-green-500 to-emerald-500',
  mindful: 'from-purple-500 to-violet-500',
}