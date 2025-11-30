/**
 * 翻译服务
 * 当前使用 MyMemory 免费 API，并在失败时降级为 LibreTranslate
 */

const translationCache = new Map<string, string>()

interface TranslationResult {
  success: boolean
  text: string
}

/**
 * 将英文翻译为中文
 * @param text 英文文本
 */
export async function translateEnToZh(text: string): Promise<string> {
  const trimmed = text.trim()
  if (!trimmed) {
    return ''
  }

  if (translationCache.has(trimmed)) {
    return translationCache.get(trimmed) as string
  }

  // 先尝试 MyMemory API
  const memoryResult = await translateWithMyMemory(trimmed)
  if (memoryResult.success) {
    translationCache.set(trimmed, memoryResult.text)
    return memoryResult.text
  }

  // 降级到 LibreTranslate（公共实例，可能较慢）
  const libreResult = await translateWithLibreTranslate(trimmed)
  if (libreResult.success) {
    translationCache.set(trimmed, libreResult.text)
    return libreResult.text
  }

  // 最终失败则返回原文
  translationCache.set(trimmed, trimmed)
  return trimmed
}

async function translateWithMyMemory(text: string): Promise<TranslationResult> {
  try {
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|zh-CN`
    )

    if (!response.ok) {
      return { success: false, text: text }
    }

    const data = await response.json()
    const translated = data?.responseData?.translatedText
    
    if (translated && typeof translated === 'string') {
      return { success: true, text: sanitizeTranslation(translated) }
    }

    // 尝试从 matches 中获取更好的结果
    const bestMatch = data?.matches?.find((match: any) => match?.translation)
    if (bestMatch?.translation) {
      return { success: true, text: sanitizeTranslation(bestMatch.translation) }
    }

    return { success: false, text: text }
  } catch (error) {
    console.error('MyMemory translation failed:', error)
    return { success: false, text: text }
  }
}

async function translateWithLibreTranslate(text: string): Promise<TranslationResult> {
  try {
    const response = await fetch('https://libretranslate.de/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: text,
        source: 'en',
        target: 'zh',
        format: 'text',
      }),
    })

    if (!response.ok) {
      return { success: false, text: text }
    }

    const data = await response.json()
    if (data?.translatedText) {
      return { success: true, text: sanitizeTranslation(data.translatedText) }
    }

    return { success: false, text: text }
  } catch (error) {
    console.error('LibreTranslate translation failed:', error)
    return { success: false, text: text }
  }
}

function sanitizeTranslation(text: string): string {
  return text
    .replace(/\u200b/g, '')
    .replace(/&quot;/g, '"')
    .trim()
}
