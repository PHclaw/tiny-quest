import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sword, Trophy, BookOpen } from 'lucide-react'
import { QuestCard } from './components/QuestCard'
import { Stats } from './components/Stats'
import { History } from './components/History'
import { useQuestStore } from './store'

type Tab = 'quest' | 'stats' | 'history'

function App() {
  const [tab, setTab] = useState<Tab>('quest')
  const { currentQuest, isRunning, tick } = useQuestStore()

  // Start a quest on mount
  useEffect(() => {
    if (!currentQuest) {
      useQuestStore.getState().generateQuest()
    }
  }, [])

  // Timer tick
  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => {
      tick()
    }, 1000)
    return () => clearInterval(interval)
  }, [isRunning, tick])

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-md mx-auto px-4 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl font-black">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              TinyQuest
            </span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">⚔️ 微型任务 — 每天一个3分钟挑战</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <TabButton
            active={tab === 'quest'}
            onClick={() => setTab('quest')}
            icon={<Sword className="w-4 h-4" />}
            label="任务"
          />
          <TabButton
            active={tab === 'stats'}
            onClick={() => setTab('stats')}
            icon={<Trophy className="w-4 h-4" />}
            label="成就"
          />
          <TabButton
            active={tab === 'history'}
            onClick={() => setTab('history')}
            icon={<BookOpen className="w-4 h-4" />}
            label="历史"
          />
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {tab === 'quest' && (
            <motion.div key="quest" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <QuestCard />
            </motion.div>
          )}
          {tab === 'stats' && (
            <motion.div key="stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Stats />
            </motion.div>
          )}
          {tab === 'history' && (
            <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <History />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tip */}
        {tab === 'quest' && !isRunning && (
          <p className="text-center text-xs text-gray-700 mt-4">
            💡 没有压力！跳过或完成都可以，明天还有新任务
          </p>
        )}
      </div>
    </div>
  )
}

function TabButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm transition-all ${
        active
          ? 'bg-gray-800 text-white border border-gray-700'
          : 'bg-gray-900 text-gray-500 hover:text-gray-300'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  )
}

export default App