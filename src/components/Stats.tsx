import { motion } from 'framer-motion'
import { useQuestStore } from '../store'
import { ACHIEVEMENTS } from '../store'
import { CATEGORY_LABELS } from '../quests'

function LevelBadge({ level, xp }: { level: number; xp: number }) {
  const maxXp = Math.pow(level + 1, 2) * 50
  const minXp = Math.pow(level, 2) * 50
  const progress = maxXp > minXp ? (xp - minXp) / (maxXp - minXp) : 1

  return (
    <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎖️</span>
          <div>
            <div className="text-white font-bold text-lg">LV {level}</div>
            <div className="text-xs text-gray-500">{xp} XP</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-purple-400 font-bold text-lg">{useQuestStore.getState().completed.length}</div>
          <div className="text-xs text-gray-500">任务完成</div>
        </div>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-2">
        <motion.div
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <p className="text-xs text-gray-600 mt-1 text-right">
        {Math.pow(level + 1, 2) * 50 - xp} XP 到 LV {level + 1}
      </p>
    </div>
  )
}

export function Stats() {
  const { completed } = useQuestStore()

  // Category breakdown
  const catCounts: Record<string, number> = {}
  for (const c of completed) {
    catCounts[c.quest.category] = (catCounts[c.quest.category] || 0) + 1
  }

  return (
    <div className="space-y-4">
      <LevelBadge level={useQuestStore.getState().level} xp={useQuestStore.getState().xp} />

      {/* Category breakdown */}
      <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800">
        <p className="text-xs text-gray-500 mb-3">任务分类</p>
        <div className="grid grid-cols-1 gap-2">
          {Object.entries(CATEGORY_LABELS).map(([cat, label]) => (
            <div key={cat} className="flex items-center justify-between">
              <span className="text-sm text-gray-400">{label}</span>
              <span className="text-sm text-white font-medium">{catCounts[cat] || 0}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800">
        <p className="text-xs text-gray-500 mb-3">🏆 成就</p>
        <div className="grid grid-cols-4 gap-2">
          {ACHIEVEMENTS.map(ach => {
            const unlocked = ach.requirement(completed)
            return (
              <motion.div
                key={ach.id}
                title={`${ach.title}: ${ach.desc}`}
                whileHover={{ scale: 1.1 }}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl ${
                  unlocked ? 'bg-gray-800' : 'bg-gray-900 opacity-30'
                }`}
              >
                <span className={`text-xl ${unlocked ? '' : 'grayscale'}`}>{ach.emoji}</span>
                <span className="text-[10px] text-gray-500 text-center leading-tight">{ach.title}</span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}