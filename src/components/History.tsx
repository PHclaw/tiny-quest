import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuestStore } from '../store'
import { CATEGORY_COLORS } from '../quests'
import { ChevronDown } from 'lucide-react'

export function History() {
  const { completed } = useQuestStore()
  const [expanded, setExpanded] = useState(false)

  if (completed.length === 0) {
    return (
      <div className="text-center py-10 text-gray-600">
        <div className="text-4xl mb-2">📋</div>
        <p className="text-sm">还没有完成任务</p>
        <p className="text-xs text-gray-700">完成一个任务就会出现在这里</p>
      </div>
    )
  }

  const displayed = expanded ? completed : completed.slice(0, 5)

  return (
    <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800">
      <div className="flex justify-between items-center mb-3">
        <p className="text-xs text-gray-500">任务历史</p>
        {completed.length > 5 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-purple-400 flex items-center gap-1"
          >
            {expanded ? '收起' : `查看全部 (${completed.length})`}
            <ChevronDown className={`w-3 h-3 transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {displayed.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="flex items-center gap-3 py-2 border-b border-gray-800 last:border-0"
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg bg-gradient-to-br ${CATEGORY_COLORS[item.quest.category]}`}>
              {item.quest.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-medium truncate">{item.quest.title}</p>
              <p className="text-xs text-gray-600">
                {new Date(item.completedAt).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${CATEGORY_COLORS[item.quest.category]} text-white`}>
              +{item.quest.energy * 10} XP
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}