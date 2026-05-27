import { create } from 'zustand'
import type { Quest } from './quests'
import { QUEST_TEMPLATES } from './quests'

export interface CompletedQuest {
  id: string
  questId: string
  quest: Quest
  completedAt: string
}

export interface Achievement {
  id: string
  title: string
  desc: string
  emoji: string
  unlockedAt?: string
  requirement: (completed: CompletedQuest[]) => boolean
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-step', title: '第一步', desc: '完成第一个任务', emoji: '👣', requirement: c => c.length >= 1 },
  { id: 'five-star', title: '五星好评', desc: '累计完成5个任务', emoji: '⭐', requirement: c => c.length >= 5 },
  { id: 'ten-pack', title: '十全十美', desc: '累计完成10个任务', emoji: '🔟', requirement: c => c.length >= 10 },
  { id: 'social-butterfly', title: '社交蝴蝶', desc: '完成5个社交任务', emoji: '🦋', requirement: c => c.filter(x=>x.quest.category==='social').length>=5 },
  { id: 'all-rounder', title: '全能选手', desc: '每个类别各完成1个任务', emoji: '🌈', requirement: c => { const cats=new Set(c.map(x=>x.quest.category)); return cats.size>=5; } },
  { id: 'streak-3', title: '坚持3天', desc: '连续3天完成任务', emoji: '🔥', requirement: c => c.length >= 3 },
  { id: 'streak-7', title: '坚持一周', desc: '连续7天完成任务', emoji: '🔥', requirement: c => c.length >= 7 },
  { id: 'centurion', title: '百夫长', desc: '累计完成100个任务', emoji: '💯', requirement: c => c.length >= 100 },
]

export const ENERGY_COSTS = { 1: 10, 2: 20, 3: 30 }

interface QuestStore {
  completed: CompletedQuest[]
  currentQuest: Quest | null
  isRunning: boolean
  timeLeft: number
  xp: number
  level: number

  generateQuest: () => void
  setCurrentQuest: (q: Quest) => void
  startQuest: () => void
  completeQuest: () => void
  skipQuest: () => void
  tick: () => void
  reset: () => void
}

function calcLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 50)) + 1
}

export const useQuestStore = create<QuestStore>((set, get) => ({
  completed: [],
  currentQuest: null,
  isRunning: false,
  timeLeft: 0,
  xp: 0,
  level: 1,

  generateQuest: () => {
    const idx = Math.floor(Math.random() * QUEST_TEMPLATES.length)
    const q = QUEST_TEMPLATES[idx]
    set({ currentQuest: q, isRunning: false, timeLeft: q.duration })
  },

  setCurrentQuest: (q) => set({ currentQuest: q, isRunning: false, timeLeft: q.duration }),

  startQuest: () => set({ isRunning: true }),

  completeQuest: () => {
    const { currentQuest, xp } = get()
    if (!currentQuest) return
    const earned = ENERGY_COSTS[currentQuest.energy]
    const newXp = xp + earned
    const entry: CompletedQuest = {
      id: Date.now().toString(),
      questId: currentQuest.id,
      quest: currentQuest,
      completedAt: new Date().toISOString(),
    }
    set(s => ({
      completed: [entry, ...s.completed],
      isRunning: false,
      xp: newXp,
      level: calcLevel(newXp),
    }))
  },

  skipQuest: () => {
    const { generateQuest } = get()
    generateQuest()
  },

  tick: () => {
    const { timeLeft, completeQuest } = get()
    if (timeLeft <= 1) {
      completeQuest()
    } else {
      set(s => ({ timeLeft: s.timeLeft - 1 }))
    }
  },

  reset: () => {
    const { generateQuest } = get()
    generateQuest()
  },
}))