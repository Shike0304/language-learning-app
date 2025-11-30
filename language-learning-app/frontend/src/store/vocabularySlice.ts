import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './index'
import type { WordData } from '../utils/mockData'

// 词汇本中的单词数据结构
export interface VocabularyWord {
  word: string
  phonetic?: string
  definitions?: any[]  // 单词释义
  addedAt: string  // 添加时间
  note?: string    // 用户笔记
  mastered: boolean  // 是否已掌握
  reviewCount: number  // 复习次数
  lastReviewAt?: string  // 上次复习时间
}

interface VocabularyState {
  words: VocabularyWord[]
  filter: 'all' | 'learning' | 'mastered'  // 筛选条件
}

// 初始状态
const initialState: VocabularyState = {
  words: [],
  filter: 'all',
}

// 从 LocalStorage 加载数据
const loadFromLocalStorage = (): VocabularyWord[] => {
  try {
    const data = localStorage.getItem('vocabulary')
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Failed to load vocabulary from localStorage:', error)
    return []
  }
}

// 保存到 LocalStorage
const saveToLocalStorage = (words: VocabularyWord[]) => {
  try {
    localStorage.setItem('vocabulary', JSON.stringify(words))
  } catch (error) {
    console.error('Failed to save vocabulary to localStorage:', error)
  }
}

// 创建 Slice
export const vocabularySlice = createSlice({
  name: 'vocabulary',
  initialState: {
    ...initialState,
    words: loadFromLocalStorage(),
  },
  reducers: {
    // 添加单词到词汇本
    addWord: (state, action: PayloadAction<WordData>) => {
      const { word, phonetic, definitions } = action.payload
      
      // 检查是否已存在
      const exists = state.words.find(w => w.word === word)
      if (exists) {
        return // 已存在，不重复添加
      }

      // 添加新单词
      const newWord: VocabularyWord = {
        word,
        phonetic,
        definitions,
        addedAt: new Date().toISOString(),
        mastered: false,
        reviewCount: 0,
      }

      state.words.unshift(newWord) // 添加到开头
      saveToLocalStorage(state.words)
    },

    // 切换单词收藏状态（添加或删除）
    toggleWord: (state, action: PayloadAction<WordData>) => {
      const { word, phonetic, definitions } = action.payload
      
      // 检查是否已存在
      const existsIndex = state.words.findIndex(w => w.word === word)
      
      if (existsIndex !== -1) {
        // 已存在，删除
        state.words.splice(existsIndex, 1)
      } else {
        // 不存在，添加
        const newWord: VocabularyWord = {
          word,
          phonetic,
          definitions,
          addedAt: new Date().toISOString(),
          mastered: false,
          reviewCount: 0,
        }
        state.words.unshift(newWord)
      }
      
      saveToLocalStorage(state.words)
    },

    // 删除单词
    removeWord: (state, action: PayloadAction<string>) => {
      state.words = state.words.filter(w => w.word !== action.payload)
      saveToLocalStorage(state.words)
    },

    // 更新笔记
    updateNote: (state, action: PayloadAction<{ word: string; note: string }>) => {
      const word = state.words.find(w => w.word === action.payload.word)
      if (word) {
        word.note = action.payload.note
        saveToLocalStorage(state.words)
      }
    },

    // 切换掌握状态
    toggleMastered: (state, action: PayloadAction<string>) => {
      const word = state.words.find(w => w.word === action.payload)
      if (word) {
        word.mastered = !word.mastered
        saveToLocalStorage(state.words)
      }
    },

    // 增加复习次数
    incrementReviewCount: (state, action: PayloadAction<string>) => {
      const word = state.words.find(w => w.word === action.payload)
      if (word) {
        word.reviewCount += 1
        word.lastReviewAt = new Date().toISOString()
        saveToLocalStorage(state.words)
      }
    },

    // 设置筛选条件
    setFilter: (state, action: PayloadAction<'all' | 'learning' | 'mastered'>) => {
      state.filter = action.payload
    },

    // 清空词汇本
    clearAll: (state) => {
      state.words = []
      saveToLocalStorage(state.words)
    },

    // 导入数据（用于数据恢复）
    importWords: (state, action: PayloadAction<VocabularyWord[]>) => {
      state.words = action.payload
      saveToLocalStorage(state.words)
    },
  },
})

// 导出 actions
export const {
  addWord,
  toggleWord,
  removeWord,
  updateNote,
  toggleMastered,
  incrementReviewCount,
  setFilter,
  clearAll,
  importWords,
} = vocabularySlice.actions

// Selectors
export const selectAllWords = (state: RootState) => state.vocabulary.words

export const selectFilteredWords = (state: RootState) => {
  const { words, filter } = state.vocabulary
  
  switch (filter) {
    case 'learning':
      return words.filter(w => !w.mastered)
    case 'mastered':
      return words.filter(w => w.mastered)
    default:
      return words
  }
}

export const selectWordCount = (state: RootState) => ({
  total: state.vocabulary.words.length,
  learning: state.vocabulary.words.filter(w => !w.mastered).length,
  mastered: state.vocabulary.words.filter(w => w.mastered).length,
})

export const selectIsWordInVocabulary = (word: string) => (state: RootState) => {
  return state.vocabulary.words.some(w => w.word === word)
}

export const selectCurrentFilter = (state: RootState) => state.vocabulary.filter

export default vocabularySlice.reducer
