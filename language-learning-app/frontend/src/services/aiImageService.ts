/**
 * AI 图片生成服务
 * 使用 Pollinations 生成语义相关图片，并提供 Unsplash 降级方案
 */

export type ImageOrientation = 'portrait' | 'landscape'

export interface GenerateImageOptions {
  definition?: string
  definitionTranslation?: string
}

export interface GeneratedImageResult {
  url: string
  fallbackUrl: string
  orientation: ImageOrientation
}

const PORTRAIT_KEYWORDS = [
  'person',
  'people',
  'man',
  'woman',
  'boy',
  'girl',
  'child',
  'student',
  'teacher',
  'portrait',
  'face',
  'character',
  'human',
  'someone'
]

function decideOrientation(text: string | undefined): ImageOrientation {
  if (!text) {
    return 'landscape'
  }

  const lower = text.toLowerCase()
  return PORTRAIT_KEYWORDS.some(keyword => lower.includes(keyword)) ? 'portrait' : 'landscape'
}

function buildPrompt(word: string, options?: GenerateImageOptions): string {
  const promptParts = [
    `High quality detailed illustration representing the English word "${word}"`
  ]

  if (options?.definition) {
    promptParts.push(`Definition: ${options.definition}`)
  }

  if (options?.definitionTranslation) {
    promptParts.push(`Chinese meaning: ${options.definitionTranslation}`)
  }

  promptParts.push('realistic lighting, cinematic composition, 8k uhd')

  return promptParts.join('. ')
}

function getDimensions(orientation: ImageOrientation): { width: number; height: number } {
  if (orientation === 'portrait') {
    // 3:4 比例（宽:高）
    return { width: 768, height: 1024 }
  }
  // 4:3 比例
  return { width: 1024, height: 768 }
}

export function buildFallbackImageUrl(word: string, orientation: ImageOrientation): string {
  const { width, height } = getDimensions(orientation)
  return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(word)}`
}

/**
 * 根据词义生成图片 URL（带有语义）
 */
export async function generateWordImage(
  word: string,
  options?: GenerateImageOptions
): Promise<GeneratedImageResult> {
  const normalizedWord = word.trim()
  if (!normalizedWord) {
    throw new Error('单词不能为空')
  }

  const combinedDescription = [options?.definition, options?.definitionTranslation]
    .filter(Boolean)
    .join(' ')

  const orientation = decideOrientation(combinedDescription)
  const { width, height } = getDimensions(orientation)
  const seed = `${normalizedWord}-${Date.now()}`
  const prompt = buildPrompt(normalizedWord, options)

  const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${width}&height=${height}&seed=${encodeURIComponent(seed)}`
  const fallbackUrl = buildFallbackImageUrl(normalizedWord, orientation)

  return {
    url: pollinationsUrl,
    fallbackUrl,
    orientation,
  }
}
