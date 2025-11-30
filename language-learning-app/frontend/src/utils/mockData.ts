/**
 * Mock 数据 - 用于开发阶段测试
 * 后续会替换为真实 API 调用
 */

export interface WordDefinition {
  partOfSpeech: string
  definition: string
  definitionTranslation?: string  // 释义中文翻译
  example?: string
  exampleTranslation?: string  // 例句中文翻译
}

export interface Pronunciation {
  text: string      // 音标
  audio?: string    // 发音URL
}

export interface WordData {
  word: string
  wordTranslation?: string  // 单词中文释义
  pronunciation?: {
    us?: Pronunciation  // 美式发音
    uk?: Pronunciation  // 英式发音
  }
  phonetic?: string      // 兼容旧版本
  audioUrl?: string      // 兼容旧版本
  definitions: WordDefinition[]
  aiImageUrl?: string    // AI生成的图片URL
}

// 模拟单词数据库
export const mockWordDatabase: Record<string, WordData> = {
  hello: {
    word: 'hello',
    phonetic: '/həˈləʊ/',
    definitions: [
      {
        partOfSpeech: 'interj.',
        definition: '你好；喂（打招呼用语）',
        example: 'Hello, how are you today?',
      },
      {
        partOfSpeech: 'n.',
        definition: '问候；打招呼',
        example: 'She gave me a cheerful hello.',
      },
    ],
  },
  
  learn: {
    word: 'learn',
    phonetic: '/lɜːn/',
    definitions: [
      {
        partOfSpeech: 'v.',
        definition: '学习；学会；得知',
        example: 'I am learning English with this amazing app!',
      },
      {
        partOfSpeech: 'v.',
        definition: '认识到；意识到',
        example: 'We learned that practice makes perfect.',
      },
    ],
  },

  beautiful: {
    word: 'beautiful',
    phonetic: '/ˈbjuːtɪfl/',
    definitions: [
      {
        partOfSpeech: 'adj.',
        definition: '美丽的；美好的',
        example: 'She has a beautiful smile.',
      },
      {
        partOfSpeech: 'adj.',
        definition: '出色的；巧妙的',
        example: 'That was a beautiful shot!',
      },
    ],
  },

  study: {
    word: 'study',
    phonetic: '/ˈstʌdi/',
    definitions: [
      {
        partOfSpeech: 'v.',
        definition: '学习；研究',
        example: 'I study English every day.',
      },
      {
        partOfSpeech: 'n.',
        definition: '学习；研究；书房',
        example: 'He is in his study reading a book.',
      },
    ],
  },

  vocabulary: {
    word: 'vocabulary',
    phonetic: '/vəˈkæbjələri/',
    definitions: [
      {
        partOfSpeech: 'n.',
        definition: '词汇；词汇量',
        example: 'Reading books helps improve your vocabulary.',
      },
      {
        partOfSpeech: 'n.',
        definition: '词汇表',
        example: 'There is a vocabulary list at the end of each chapter.',
      },
    ],
  },

  practice: {
    word: 'practice',
    phonetic: '/ˈpræktɪs/',
    definitions: [
      {
        partOfSpeech: 'n.',
        definition: '练习；实践',
        example: 'Practice makes perfect.',
      },
      {
        partOfSpeech: 'v.',
        definition: '练习；实行',
        example: 'You need to practice speaking English regularly.',
      },
    ],
  },

  improve: {
    word: 'improve',
    phonetic: '/ɪmˈpruːv/',
    definitions: [
      {
        partOfSpeech: 'v.',
        definition: '改进；提高',
        example: 'This app will help you improve your English skills.',
      },
      {
        partOfSpeech: 'v.',
        definition: '改善；好转',
        example: 'The weather is improving.',
      },
    ],
  },

  knowledge: {
    word: 'knowledge',
    phonetic: '/ˈnɒlɪdʒ/',
    definitions: [
      {
        partOfSpeech: 'n.',
        definition: '知识；学问',
        example: 'Knowledge is power.',
      },
      {
        partOfSpeech: 'n.',
        definition: '了解；知晓',
        example: 'He has a good knowledge of computer science.',
      },
    ],
  },

  happy: {
    word: 'happy',
    phonetic: '/ˈhæpi/',
    definitions: [
      {
        partOfSpeech: 'adj.',
        definition: '快乐的；幸福的',
        example: 'I am happy to help you learn English!',
      },
      {
        partOfSpeech: 'adj.',
        definition: '乐意的；高兴的',
        example: 'I would be happy to answer your questions.',
      },
    ],
  },

  important: {
    word: 'important',
    phonetic: '/ɪmˈpɔːtnt/',
    definitions: [
      {
        partOfSpeech: 'adj.',
        definition: '重要的；重大的',
        example: 'Learning English is very important in modern society.',
      },
      {
        partOfSpeech: 'adj.',
        definition: '有地位的；有影响的',
        example: 'She is an important person in the company.',
      },
    ],
  },

  success: {
    word: 'success',
    phonetic: '/səkˈses/',
    definitions: [
      {
        partOfSpeech: 'n.',
        definition: '成功；胜利',
        example: 'Hard work is the key to success.',
      },
      {
        partOfSpeech: 'n.',
        definition: '成功的人或事',
        example: 'The event was a great success.',
      },
    ],
  },

  achieve: {
    word: 'achieve',
    phonetic: '/əˈtʃiːv/',
    definitions: [
      {
        partOfSpeech: 'v.',
        definition: '实现；达到',
        example: 'You can achieve your goals with this app.',
      },
      {
        partOfSpeech: 'v.',
        definition: '取得；获得',
        example: 'She achieved excellent results in the exam.',
      },
    ],
  },

  friend: {
    word: 'friend',
    phonetic: '/frend/',
    definitions: [
      {
        partOfSpeech: 'n.',
        definition: '朋友；友人',
        example: 'A friend in need is a friend indeed.',
      },
      {
        partOfSpeech: 'n.',
        definition: '支持者；赞助者',
        example: 'He is a friend of the arts.',
      },
    ],
  },

  wonderful: {
    word: 'wonderful',
    phonetic: '/ˈwʌndəfl/',
    definitions: [
      {
        partOfSpeech: 'adj.',
        definition: '极好的；精彩的',
        example: 'What a wonderful day!',
      },
      {
        partOfSpeech: 'adj.',
        definition: '令人惊奇的',
        example: 'It was a wonderful experience.',
      },
    ],
  },

  create: {
    word: 'create',
    phonetic: '/kriˈeɪt/',
    definitions: [
      {
        partOfSpeech: 'v.',
        definition: '创造；创建',
        example: 'We created this app to help you learn English.',
      },
      {
        partOfSpeech: 'v.',
        definition: '引起；造成',
        example: 'The news created a sensation.',
      },
    ],
  },

  understand: {
    word: 'understand',
    phonetic: '/ˌʌndəˈstænd/',
    definitions: [
      {
        partOfSpeech: 'v.',
        definition: '理解；明白',
        example: 'I understand what you mean.',
      },
      {
        partOfSpeech: 'v.',
        definition: '听说；获悉',
        example: 'I understand you are learning English.',
      },
    ],
  },

  remember: {
    word: 'remember',
    phonetic: '/rɪˈmembə(r)/',
    definitions: [
      {
        partOfSpeech: 'v.',
        definition: '记得；记起',
        example: 'I remember learning this word yesterday.',
      },
      {
        partOfSpeech: 'v.',
        definition: '牢记；铭记',
        example: 'Please remember to review your vocabulary.',
      },
    ],
  },

  adventure: {
    word: 'adventure',
    phonetic: '/ədˈventʃə(r)/',
    definitions: [
      {
        partOfSpeech: 'n.',
        definition: '冒险；奇遇',
        example: 'Learning a new language is an adventure.',
      },
      {
        partOfSpeech: 'n.',
        definition: '冒险经历',
        example: 'Life is full of adventures.',
      },
    ],
  },

  challenge: {
    word: 'challenge',
    phonetic: '/ˈtʃælɪndʒ/',
    definitions: [
      {
        partOfSpeech: 'n.',
        definition: '挑战；难题',
        example: 'Learning vocabulary is a fun challenge.',
      },
      {
        partOfSpeech: 'v.',
        definition: '向...挑战',
        example: 'This app challenges you to learn new words every day.',
      },
    ],
  },

  confident: {
    word: 'confident',
    phonetic: '/ˈkɒnfɪdənt/',
    definitions: [
      {
        partOfSpeech: 'adj.',
        definition: '自信的；有信心的',
        example: 'I am confident that I can master English.',
      },
      {
        partOfSpeech: 'adj.',
        definition: '确信的；肯定的',
        example: 'We are confident of success.',
      },
    ],
  },

  discover: {
    word: 'discover',
    phonetic: '/dɪˈskʌvə(r)/',
    definitions: [
      {
        partOfSpeech: 'v.',
        definition: '发现；找到',
        example: 'Discover new words with our AI-powered search.',
      },
      {
        partOfSpeech: 'v.',
        definition: '了解到；认识到',
        example: 'I discovered that practice is essential.',
      },
    ],
  },

  explore: {
    word: 'explore',
    phonetic: '/ɪkˈsplɔː(r)/',
    definitions: [
      {
        partOfSpeech: 'v.',
        definition: '探索；考察',
        example: 'Explore the world of English vocabulary.',
      },
      {
        partOfSpeech: 'v.',
        definition: '探讨；研究',
        example: 'Let\'s explore different learning methods.',
      },
    ],
  },
}

/**
 * 模拟搜索单词
 * @param query 搜索词
 * @returns 单词数据或 null
 */
export const searchWord = (query: string): WordData | null => {
  // 转换为小写进行匹配
  const normalizedQuery = query.toLowerCase().trim()
  
  // 精确匹配
  if (mockWordDatabase[normalizedQuery]) {
    return mockWordDatabase[normalizedQuery]
  }
  
  // 模糊匹配（包含查询词的单词）
  const fuzzyMatch = Object.keys(mockWordDatabase).find(key => 
    key.includes(normalizedQuery)
  )
  
  if (fuzzyMatch) {
    return mockWordDatabase[fuzzyMatch]
  }
  
  return null
}

/**
 * 获取搜索历史（暂时返回 mock 数据）
 */
export const getSearchHistory = (): string[] => {
  // 从 LocalStorage 读取历史记录
  const history = localStorage.getItem('searchHistory')
  if (history) {
    return JSON.parse(history)
  }
  return ['hello', 'beautiful', 'study', 'practice', 'improve']
}

/**
 * 保存搜索历史
 */
export const saveSearchHistory = (word: string): void => {
  const history = getSearchHistory()
  
  // 去重并添加到开头
  const newHistory = [word, ...history.filter(w => w !== word)]
  
  // 只保留最近 10 条
  const limitedHistory = newHistory.slice(0, 10)
  
  localStorage.setItem('searchHistory', JSON.stringify(limitedHistory))
}

/**
 * 清空搜索历史
 */
export const clearSearchHistory = (): void => {
  localStorage.removeItem('searchHistory')
}

/**
 * 获取热门单词推荐
 */
export const getPopularWords = (): string[] => {
  return ['hello', 'learn', 'practice', 'success', 'happy', 'explore']
}
