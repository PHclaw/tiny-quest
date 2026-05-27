import { motion } from 'framer-motion'
import { useQuestStore } from '../store'
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../quests'

export function QuestCard() {
  const { currentQuest, isRunning, timeLeft, startQuest, skipQuest, completeQuest, reset } = useQuestStore()

  if (!currentQuest) return null

  const mins = Math.floor(timeLeft / 60)
  const secs = timeLeft % 60

  return (
    <div className="relative">
      {/* Quest card */}
      <motion.div
        key={currentQuest.id}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        className="bg-gray-900 rounded-2xl p-6 border border-gray-800"
      >
        {/* Category badge */}
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${CATEGORY_COLORS[currentQuest.category]} text-white mb-4`}>
          <span>{currentQuest.emoji}</span>
          <span>{CATEGORY_LABELS[currentQuest.category]}</span>
        </div>

        {/* Title & desc */}
        <h2 className="text-2xl font-bold text-white mb-2">{currentQuest.title}</h2>
        <p className="text-gray-400 text-sm mb-5">{currentQuest.desc}</p>

        {/* Timer */}
        {isRunning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mb-5"
          >
            <div className="text-5xl font-mono font-bold text-white">
              {mins > 0 && <span>{mins}:</span>}
              <span>{secs.toString().padStart(2, '0')}</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2 mt-3 overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${
                  currentQuest.category === 'social' ? 'bg-blue-500' :
                  currentQuest.category === 'learning' ? 'bg-yellow-500' :
                  currentQuest.category === 'creative' ? 'bg-pink-500' :
                  currentQuest.category === 'physical' ? 'bg-green-500' :
                  'bg-purple-500'
                }`}
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: currentQuest.duration, ease: 'linear' }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">专注完成任务...</p>
          </motion.div>
        )}

        {/* Energy cost */}
        {!isRunning && (
          <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
            <span>⚡ 消耗精力值:</span>
            <span className={
              currentQuest.energy === 1 ? 'text-green-400' :
              currentQuest.energy === 2 ? 'text-yellow-400' : 'text-red-400'
            }>
              {currentQuest.energy === 1 ? '● 少' : currentQuest.energy === 2 ? '●● 中' : '●●● 多'}
            </span>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          {!isRunning ? (
            <>
              <button
                onClick={startQuest}
                className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-pink-700 transition-all active:scale-95"
              >
                ⚔️ 开始任务
              </button>
              <button
                onClick={skipQuest}
                className="px-4 py-3 bg-gray-800 text-gray-400 rounded-xl hover:bg-gray-700 transition-all text-sm"
              >
                🔄 换一个
              </button>
            </>
          ) : (
            <>
              <button
                onClick={completeQuest}
                className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-medium hover:from-green-600 hover:to-emerald-600 transition-all active:scale-95"
              >
                ✅ 完成了！
              </button>
              <button
                onClick={reset}
                className="px-4 py-3 bg-gray-800 text-gray-400 rounded-xl hover:bg-gray-700 transition-all text-sm"
              >
                ⏭️ 跳过
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}