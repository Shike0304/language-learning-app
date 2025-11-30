/**
 * 词典 API 服务
 * 使用 Free Dictionary API: https://dictionaryapi.dev/
 * 完全免费，无需 API Key
 */

import type { WordData, WordDefinition } from '../utils/mockData'
import { translateEnToZh } from './translationService'

// Free Dictionary API 响应类型
interface FreeDictionaryResponse {
  word: string
  phonetic?: string
  phonetics: Array<{
    text?: string
    audio?: string
    sourceUrl?: string
    license?: {
      name: string
      url: string
    }
  }>
  meanings: Array<{
    partOfSpeech: string
    definitions: Array<{
      definition: string
      example?: string
      synonyms?: string[]
      antonyms?: string[]
    }>
  }>
  origin?: string
  sourceUrls?: string[]
}

/**
 * 从音频URL判断是美式还是英式发音
 */
function getAccentType(audioUrl: string): 'us' | 'uk' | 'other' {
  const lowerUrl = audioUrl.toLowerCase()
  // Free Dictionary API 的音频 URL 格式通常是：
  // https://api.dictionaryapi.dev/media/pronunciations/en/improve-us.mp3
  // https://api.dictionaryapi.dev/media/pronunciations/en/improve-uk.mp3
  if (lowerUrl.includes('-us.mp3') || lowerUrl.includes('/us.mp3') || lowerUrl.includes('/us/')) {
    return 'us'
  } else if (lowerUrl.includes('-uk.mp3') || lowerUrl.includes('/uk.mp3') || lowerUrl.includes('/uk/')) {
    return 'uk'
  }
  return 'other'
}

/**
 * 从音标文本判断是美式还是英式
 */
function getAccentTypeFromPhonetic(phoneticText: string): 'us' | 'uk' | 'other' {
  // 美式音标通常使用 /r/ 音
  // 英式音标在某些位置不发 r 音
  // 这只是启发式判断，不一定准确
  if (phoneticText.includes('ɑːr') || phoneticText.includes('ɝ')) {
    return 'us'
  } else if (phoneticText.includes('ɑː') && !phoneticText.includes('r')) {
    return 'uk'
  }
  return 'other'
}

/**
 * 查询单词
 * @param word 要查询的单词
 * @returns 单词数据
 */
export async function lookupWord(word: string): Promise<WordData> {
  const normalizedWord = word.trim().toLowerCase()
  
  if (!normalizedWord) {
    throw new Error('请输入要查询的单词')
  }

  try {
    // 调用 Free Dictionary API
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${normalizedWord}`
    )

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`未找到单词 "${word}"，请检查拼写或尝试其他单词`)
      }
      throw new Error('查询失败，请稍后重试')
    }

    const data: FreeDictionaryResponse[] = await response.json()
    
    if (!data || data.length === 0) {
      throw new Error(`未找到单词 "${word}"`)
    }

    let entry = data[0]
    let mergedPhonetics = [...entry.phonetics]

    if (!hasAccentPhonetic(mergedPhonetics, 'uk')) {
      const ukEntry = await fetchAdditionalEntry(normalizedWord, 'en_GB')
      if (ukEntry) {
        mergedPhonetics = mergePhonetics(mergedPhonetics, ukEntry.phonetics)
      }
    }

    if (!hasAccentPhonetic(mergedPhonetics, 'us')) {
      const usEntry = await fetchAdditionalEntry(normalizedWord, 'en_US')
      if (usEntry) {
        mergedPhonetics = mergePhonetics(mergedPhonetics, usEntry.phonetics)
      }
    }

    entry = {
      ...entry,
      phonetics: mergedPhonetics,
    }

    // 转换为我们的数据格式
    return await transformApiResponse(entry)
    
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('网络错误，请检查网络连接')
  }
}

/**
 * 转换 API 响应为我们的数据格式
 */
async function transformApiResponse(apiData: FreeDictionaryResponse): Promise<WordData> {
  // 提取美式和英式发音（基于音频URL）
  const usPronunciationFromUrl = apiData.phonetics.find(p => 
    p.audio && getAccentType(p.audio) === 'us'
  )
  const ukPronunciationFromUrl = apiData.phonetics.find(p => 
    p.audio && getAccentType(p.audio) === 'uk'
  )
  
  // 收集所有有音频的发音
  const allPronunciationsWithAudio = apiData.phonetics.filter(p => p.audio)
  
  // 收集所有有音标的发音（可能没有音频）
  const allPronunciationsWithText = apiData.phonetics.filter(p => p.text)
  
  // 尝试基于音标文本判断
  const usPronunciationFromText = allPronunciationsWithText.find(p =>
    p.text && getAccentTypeFromPhonetic(p.text) === 'us'
  )
  const ukPronunciationFromText = allPronunciationsWithText.find(p =>
    p.text && getAccentTypeFromPhonetic(p.text) === 'uk'
  )
  
  // 构建发音对象
  const pronunciation = {
    us: usPronunciationFromUrl || usPronunciationFromText || allPronunciationsWithAudio[0] || allPronunciationsWithText[0] 
      ? {
          text: (usPronunciationFromUrl?.text || usPronunciationFromText?.text || 
                 allPronunciationsWithAudio[0]?.text || allPronunciationsWithText[0]?.text || 
                 apiData.phonetic || '/ˈ/'),
          audio: usPronunciationFromUrl?.audio || allPronunciationsWithAudio[0]?.audio
        }
      : undefined,
    uk: ukPronunciationFromUrl || ukPronunciationFromText || allPronunciationsWithAudio[1]
      ? {
          text: (ukPronunciationFromUrl?.text || ukPronunciationFromText?.text || 
                 allPronunciationsWithAudio[1]?.text || 
                 apiData.phonetic || '/ˈ/'),
          audio: ukPronunciationFromUrl?.audio || allPronunciationsWithAudio[1]?.audio
        }
      : undefined
  }

  // 转换释义（每个词性取前3个释义，每个释义最多1个例句）
  const definitions: WordDefinition[] = []
  
  apiData.meanings.forEach(meaning => {
    const topDefinitions = meaning.definitions.slice(0, 3)
    
    topDefinitions.forEach(def => {
      definitions.push({
        partOfSpeech: meaning.partOfSpeech,
        definition: def.definition,
        example: def.example,
      })
    })
  })

  // 如果没有释义，添加一个默认的
  if (definitions.length === 0) {
    definitions.push({
      partOfSpeech: 'unknown',
      definition: 'No definition available',
    })
  }

  const {
    definitions: definitionsWithTranslation,
    wordTranslation,
  } = await enrichWithTranslations(definitions, apiData.word)

  return {
    word: apiData.word,
    wordTranslation,
    pronunciation,
    // 兼容旧版本
    phonetic: apiData.phonetic || pronunciation.us?.text || pronunciation.uk?.text || '',
    audioUrl: pronunciation.us?.audio || pronunciation.uk?.audio,
    definitions: definitionsWithTranslation,
    // AI 图片 URL（后续实现）
    aiImageUrl: undefined
  }
}

function hasAccentPhonetic(phonetics: FreeDictionaryResponse['phonetics'], accent: 'us' | 'uk'): boolean {
  return phonetics.some(phonetic => {
    if (phonetic.audio && getAccentType(phonetic.audio) === accent) {
      return true
    }
    if (phonetic.text && getAccentTypeFromPhonetic(phonetic.text) === accent) {
      return true
    }
    return false
  })
}

function mergePhonetics(
  primary: FreeDictionaryResponse['phonetics'],
  additional: FreeDictionaryResponse['phonetics']
): FreeDictionaryResponse['phonetics'] {
  const merged = [...primary]

  additional.forEach(phonetic => {
    if (!phonetic.audio && !phonetic.text) {
      return
    }

    const exists = merged.some(existing => {
      if (phonetic.audio && existing.audio) {
        return existing.audio === phonetic.audio
      }
      if (!phonetic.audio && !existing.audio && phonetic.text && existing.text) {
        return existing.text === phonetic.text
      }
      return false
    })

    if (!exists) {
      merged.push(phonetic)
    }
  })

  return merged
}

async function fetchAdditionalEntry(word: string, locale: 'en_GB' | 'en_US'): Promise<FreeDictionaryResponse | null> {
  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/${locale}/${word}`
    )

    if (!response.ok) {
      return null
    }

    const data: FreeDictionaryResponse[] = await response.json()
    if (Array.isArray(data) && data.length > 0) {
      return data[0]
    }
    return null
  } catch (error) {
    console.warn(`Failed to fetch ${locale} entry for "${word}":`, error)
    return null
  }
}

async function enrichWithTranslations(
  definitions: WordDefinition[],
  word?: string
): Promise<{ definitions: WordDefinition[]; wordTranslation?: string }> {
  const uniqueTexts = new Set<string>()

  if (word) {
    uniqueTexts.add(word)
  }

  definitions.forEach(def => {
    uniqueTexts.add(def.definition)
    if (def.example) {
      uniqueTexts.add(def.example)
    }
  })

  const textArray = Array.from(uniqueTexts).filter(Boolean)
  const translationEntries = await Promise.all(
    textArray.map(async text => {
      const translated = await translateEnToZh(text)
      return [text, translated] as const
    })
  )

  const translationMap = new Map<string, string>(translationEntries)

  return {
    definitions: definitions.map(def => ({
      ...def,
      definitionTranslation: translationMap.get(def.definition) || def.definition,
      exampleTranslation: def.example ? translationMap.get(def.example) || def.example : undefined,
    })),
    wordTranslation: word ? translationMap.get(word) || word : undefined,
  }
}

/**
 * 获取单词发音 URL
 * @param word 单词
 * @returns 发音音频 URL（如果存在）
 */
export async function getWordAudio(word: string): Promise<string | null> {
  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`
    )

    if (!response.ok) {
      return null
    }

    const data: FreeDictionaryResponse[] = await response.json()
    
    if (!data || data.length === 0) {
      return null
    }

    // 查找第一个有音频的发音
    const phoneticWithAudio = data[0].phonetics.find(p => p.audio)
    return phoneticWithAudio?.audio || null
    
  } catch (error) {
    console.error('Failed to get word audio:', error)
    return null
  }
}

/**
 * 批量查询单词（用于预加载）
 * @param words 单词列表
 * @returns 单词数据列表
 */
export async function lookupMultipleWords(
  words: string[]
): Promise<Array<WordData | null>> {
  const promises = words.map(word => 
    lookupWord(word).catch(error => {
      console.error(`Failed to lookup word "${word}":`, error)
      return null
    })
  )
  
  return Promise.all(promises)
}

/**
 * 检查单词是否存在
 * @param word 单词
 * @returns 是否存在
 */
export async function checkWordExists(word: string): Promise<boolean> {
  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`
    )
    return response.ok
  } catch {
    return false
  }
}
