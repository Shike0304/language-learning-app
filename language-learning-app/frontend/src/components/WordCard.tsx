import { Card, Button, Tag, Typography, Space, Divider, message, Collapse } from 'antd'
import { 
  HeartOutlined, 
  HeartFilled, 
  SoundOutlined, 
  ReloadOutlined,
  PlusOutlined 
} from '@ant-design/icons'
import { useState, useEffect, useRef } from 'react'
import { generateWordImage, buildFallbackImageUrl, type GeneratedImageResult } from '../services/aiImageService'

const { Title, Text, Paragraph } = Typography
const { Panel } = Collapse

interface WordDefinition {
  partOfSpeech: string
  definition: string
  example?: string
  exampleTranslation?: string
}

interface Pronunciation {
  text: string
  audio?: string
}

interface WordCardProps {
  word: string
  wordTranslation?: string
  phonetic?: string  // 兼容旧版本
  pronunciation?: {
    us?: Pronunciation
    uk?: Pronunciation
  }
  definitions: WordDefinition[]
  audioUrl?: string  // 兼容旧版本
  aiImageUrl?: string
  onFavorite?: () => void
  isFavorited?: boolean
}

const WordCard = ({ 
  word, 
  wordTranslation,
  phonetic,
  pronunciation,
  definitions, 
  audioUrl,
  aiImageUrl,
  onFavorite, 
  isFavorited = false 
}: WordCardProps) => {
  const [favorited, setFavorited] = useState(isFavorited)
  const [usAudioPlaying, setUsAudioPlaying] = useState(false)
  const [ukAudioPlaying, setUkAudioPlaying] = useState(false)
  const [imageLoading, setImageLoading] = useState(false)
  const [currentImage, setCurrentImage] = useState<GeneratedImageResult | undefined>(
    aiImageUrl
      ? {
          url: aiImageUrl,
          fallbackUrl: buildFallbackImageUrl(word, 'landscape'),
          orientation: 'landscape',
        }
      : undefined
  )
  const [showImage, setShowImage] = useState(Boolean(aiImageUrl))
  const [playingAudio, setPlayingAudio] = useState<{ [key: string]: boolean }>({})
  
  const usAudioRef = useRef<HTMLAudioElement | null>(null)
  const ukAudioRef = useRef<HTMLAudioElement | null>(null)
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({})

  const displayTranslation = wordTranslation && wordTranslation.toLowerCase() !== word.toLowerCase()

  const createPlaceholderImage = (orientation: GeneratedImageResult['orientation']) => {
    const width = orientation === 'portrait' ? 600 : 800
    const height = orientation === 'portrait' ? 800 : 600
    const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect fill="#f0f0f0" width="100%" height="100%"/><text x="50%" y="50%" font-size="32" fill="#999999" text-anchor="middle" dominant-baseline="middle">图片加载失败</text></svg>`
    return `data:image/svg+xml,${encodeURIComponent(svg)}`
  }

  // 词性映射：完整形式 → 简写
  const partOfSpeechMap: Record<string, string> = {
    'noun': 'n.',
    'verb': 'v.',
    'adjective': 'adj.',
    'adverb': 'adv.',
    'pronoun': 'pron.',
    'preposition': 'prep.',
    'conjunction': 'conj.',
    'interjection': 'interj.',
  }

  // 转换词性为简写
  const getShortPartOfSpeech = (pos: string): string => {
    return partOfSpeechMap[pos.toLowerCase()] || pos
  }

  // 同步外部状态
  useEffect(() => {
    setFavorited(isFavorited)
  }, [isFavorited])

  // 同步 AI 图片
  useEffect(() => {
    if (aiImageUrl) {
      setCurrentImage({
        url: aiImageUrl,
        fallbackUrl: buildFallbackImageUrl(word, 'landscape'),
        orientation: 'landscape',
      })
      setShowImage(true)
    } else {
      setShowImage(false)
      setCurrentImage(undefined)
    }
  }, [aiImageUrl, word])

  // 初始化美式发音
  useEffect(() => {
    const usAudio = pronunciation?.us?.audio || audioUrl
    if (usAudio) {
      usAudioRef.current = new Audio(usAudio)
      usAudioRef.current.addEventListener('ended', () => setUsAudioPlaying(false))
      usAudioRef.current.addEventListener('error', () => {
        setUsAudioPlaying(false)
        message.error('美式发音加载失败')
      })
    }
    return () => {
      if (usAudioRef.current) {
        usAudioRef.current.pause()
        usAudioRef.current = null
      }
    }
  }, [pronunciation?.us?.audio, audioUrl])

  // 初始化英式发音
  useEffect(() => {
    const ukAudio = pronunciation?.uk?.audio
    if (ukAudio) {
      ukAudioRef.current = new Audio(ukAudio)
      ukAudioRef.current.addEventListener('ended', () => setUkAudioPlaying(false))
      ukAudioRef.current.addEventListener('error', () => {
        setUkAudioPlaying(false)
        message.error('英式发音加载失败')
      })
    }
    return () => {
      if (ukAudioRef.current) {
        ukAudioRef.current.pause()
        ukAudioRef.current = null
      }
    }
  }, [pronunciation?.uk?.audio])

  // 播放发音
  const handlePronounce = (type: 'us' | 'uk') => {
    const audioRef = type === 'us' ? usAudioRef : ukAudioRef
    const setPlaying = type === 'us' ? setUsAudioPlaying : setUkAudioPlaying
    
    if (!audioRef.current) {
      message.warning(`暂无${type === 'us' ? '美式' : '英式'}发音`)
      return
    }

    setPlaying(true)
    audioRef.current.currentTime = 0
    audioRef.current.play().catch(() => {
      setPlaying(false)
      message.error('播放失败')
    })
  }

  // 播放文本语音（TTS）
  const handlePlayText = (text: string, key: string) => {
    if (!text) return
    
    // 清理之前的音频
    if (audioRefs.current[key]) {
      audioRefs.current[key].pause()
      delete audioRefs.current[key]
    }

    // 使用 Web Speech API
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel() // 停止之前的播放
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.9
      
      setPlayingAudio(prev => ({ ...prev, [key]: true }))
      
      utterance.onend = () => {
        setPlayingAudio(prev => ({ ...prev, [key]: false }))
      }
      
      utterance.onerror = () => {
        setPlayingAudio(prev => ({ ...prev, [key]: false }))
        message.error('朗读失败')
      }
      
      window.speechSynthesis.speak(utterance)
    } else {
      message.warning('您的浏览器不支持语音朗读')
    }
  }

  // 处理收藏
  const handleFavorite = () => {
    onFavorite?.()
  }

  // 生成AI图片
  const handleGenerateImage = async () => {
    setImageLoading(true)
    try {
      const primaryDefinition = definitions[0]
      const translationForPrompt = primaryDefinition?.definitionTranslation &&
        primaryDefinition.definitionTranslation !== primaryDefinition.definition
          ? primaryDefinition.definitionTranslation
          : undefined

      const imageResult = await generateWordImage(word, {
        definition: primaryDefinition?.definition,
        definitionTranslation: translationForPrompt,
      })

      setCurrentImage(imageResult)
      setShowImage(true)
      message.success('图片生成成功')
    } catch (error) {
      message.error(error instanceof Error ? error.message : '图片生成失败')
    } finally {
      setImageLoading(false)
    }
  }

  const handleImageError = () => {
    setCurrentImage(prev => {
      if (!prev) {
        return prev
      }

      if (prev.fallbackUrl && prev.url !== prev.fallbackUrl) {
        message.warning('主图加载失败，尝试备用图片')
        return {
          ...prev,
          url: `${prev.fallbackUrl}&t=${Date.now()}`,
          fallbackUrl: '',
        }
      }

      message.error('备用图片加载失败，使用占位图')
      return {
        ...prev,
        url: createPlaceholderImage(prev.orientation),
        fallbackUrl: '',
      }
    })
  }

  // 保存到生词本
  const handleSaveWord = () => {
    if (!favorited) {
      handleFavorite()
    } else {
      message.info('已在生词本中')
    }
  }

  // 词性颜色映射
  const getPartOfSpeechColor = (pos: string) => {
    const colorMap: Record<string, string> = {
      'noun': 'blue',
      'verb': 'green', 
      'adjective': 'orange',
      'adverb': 'purple',
      'preposition': 'cyan',
      'conjunction': 'magenta',
      'pronoun': 'red',
      'interjection': 'gold',
    }
    return colorMap[pos] || 'default'
  }

  // 按词性分组释义
  const groupedDefinitions = definitions.reduce((acc, def) => {
    if (!acc[def.partOfSpeech]) {
      acc[def.partOfSpeech] = []
    }
    acc[def.partOfSpeech].push(def)
    return acc
  }, {} as Record<string, WordDefinition[]>)

  // 获取所有例句（用于"查看更多"）
  const allExamples = definitions
    .filter(def => def.example)
    .map((def, idx) => ({ ...def, index: idx }))

  return (
    <Card className="shadow-lg rounded-2xl hover:shadow-xl transition-shadow duration-300">
      {/* 头部：单词 */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <Title level={2} className="!mb-1 flex items-baseline gap-3">
            <span>{word}</span>
            {displayTranslation && (
              <Text className="text-xl text-gray-500 font-medium">
                {wordTranslation}
              </Text>
            )}
          </Title>
        </div>
        <Button
          type="text"
          icon={favorited ? <HeartFilled className="text-red-500" /> : <HeartOutlined />}
          onClick={handleFavorite}
          size="large"
          className={`hover:scale-110 transition-transform ${favorited ? 'text-red-500' : ''}`}
        />
      </div>

      {/* 发音部分 */}
      <div className="mb-6 space-y-2">
        {/* 美式发音 */}
        {(pronunciation?.us || phonetic) && (
          <div className="flex items-center gap-2">
            <Text strong className="text-blue-600 w-10">美</Text>
            <Text type="secondary" className="text-base">
              {pronunciation?.us?.text || phonetic}
            </Text>
            {(pronunciation?.us?.audio || audioUrl) && (
              <Button
                type="text"
                icon={<SoundOutlined />}
                onClick={() => handlePronounce('us')}
                loading={usAudioPlaying}
                className="hover:text-blue-500 ml-1"
                size="small"
              />
            )}
          </div>
        )}
        
        {/* 英式发音 */}
        {pronunciation?.uk && (
          <div className="flex items-center gap-2">
            <Text strong className="text-red-600 w-10">英</Text>
            <Text type="secondary" className="text-base">
              {pronunciation.uk.text}
            </Text>
            {pronunciation.uk.audio && (
              <Button
                type="text"
                icon={<SoundOutlined />}
                onClick={() => handlePronounce('uk')}
                loading={ukAudioPlaying}
                className="hover:text-red-500 ml-1"
                size="small"
              />
            )}
          </div>
        )}
      </div>

      <Divider className="my-4" />

      {/* 释义列表 - 按词性分组，每个词性只显示1个示例 */}
      <div className="space-y-5">
        {Object.entries(groupedDefinitions).map(([partOfSpeech, defs], idx) => {
          const firstDef = defs[0] // 只取第一个释义
          const defKey = `def-${idx}`
          
          return (
            <div key={idx}>
              <Tag color={getPartOfSpeechColor(partOfSpeech)} className="mb-3">
                {getShortPartOfSpeech(partOfSpeech)}
              </Tag>
              
              <div className="pl-4 border-l-4 border-gray-100">
                {/* 英文释义 + 朗读按钮 */}
                <div className="flex items-start gap-2 mb-2">
                  <Button
                    type="text"
                    icon={<SoundOutlined />}
                    onClick={() => handlePlayText(firstDef.definition, defKey)}
                    loading={playingAudio[defKey]}
                    size="small"
                    className="hover:text-blue-500 mt-0.5"
                  />
                  <Paragraph className="!mb-0 text-base font-medium flex-1">
                    {firstDef.definition}
                  </Paragraph>
                </div>
                
                {/* 中文翻译 */}
                {firstDef.definitionTranslation && firstDef.definitionTranslation !== firstDef.definition && (
                  <Paragraph className="!mb-0 text-gray-500 text-sm pl-4">
                    {firstDef.definitionTranslation}
                  </Paragraph>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* 例句部分 - 中英文显示 + 朗读 */}
      {allExamples.length > 0 && (
        <>
          <Divider className="my-4" />
          <div className="space-y-3">
            <Text strong className="text-base">例句</Text>
            
            {/* 显示前2个例句 */}
            {allExamples.slice(0, 2).map((item, idx) => {
              const exampleKey = `example-${idx}`
              return (
                <div key={idx} className="pl-4 border-l-2 border-blue-200 space-y-1">
                  {/* 英文例句 + 朗读按钮 */}
                  <div className="flex items-start gap-2">
                    <Button
                      type="text"
                      icon={<SoundOutlined />}
                      onClick={() => handlePlayText(item.example || '', exampleKey)}
                      loading={playingAudio[exampleKey]}
                      size="small"
                      className="hover:text-blue-500 mt-0.5"
                    />
                    <Paragraph className="!mb-0 text-gray-700 italic flex-1">
                      "{item.example}"
                    </Paragraph>
                  </div>
                  
                  {/* 中文翻译 */}
                  {item.exampleTranslation && item.exampleTranslation !== item.example && (
                    <Paragraph className="!mb-0 text-gray-500 text-sm pl-4">
                      {item.exampleTranslation}
                    </Paragraph>
                  )}
                </div>
              )
            })}

            {/* 更多例句折叠 */}
            {allExamples.length > 2 && (
              <Collapse ghost>
                <Panel header={`查看更多例句 (${allExamples.length - 2})`} key="1">
                  <div className="space-y-3">
                    {allExamples.slice(2).map((item, idx) => {
                      const exampleKey = `example-more-${idx}`
                      return (
                        <div key={idx} className="pl-4 border-l-2 border-blue-200 space-y-1">
                          {/* 英文例句 + 朗读按钮 */}
                          <div className="flex items-start gap-2">
                            <Button
                              type="text"
                              icon={<SoundOutlined />}
                              onClick={() => handlePlayText(item.example || '', exampleKey)}
                              loading={playingAudio[exampleKey]}
                              size="small"
                              className="hover:text-blue-500 mt-0.5"
                            />
                            <Paragraph className="!mb-0 text-gray-700 italic flex-1">
                              "{item.example}"
                            </Paragraph>
                          </div>
                          
                          {/* 中文翻译 */}
                          {item.exampleTranslation && item.exampleTranslation !== item.example && (
                            <Paragraph className="!mb-0 text-gray-500 text-sm pl-4">
                              {item.exampleTranslation}
                            </Paragraph>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </Panel>
              </Collapse>
            )}
          </div>
        </>
      )}

      {/* AI 生成图片 */}
      {showImage && currentImage && (
        <>
          <Divider className="my-4" />
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden group">
              <div
                style={{ aspectRatio: currentImage.orientation === 'portrait' ? '3 / 4' : '4 / 3' }}
              >
                <img 
                  src={currentImage.url}
                  alt={word}
                  className="w-full h-full object-cover"
                  onError={handleImageError}
                />
              </div>
              {/* 左上角：重新生成按钮 */}
              <Button
                icon={<ReloadOutlined />}
                onClick={handleGenerateImage}
                loading={imageLoading}
                className="absolute top-3 left-3 shadow-lg"
                size="small"
              >
                重新生成
              </Button>
              {/* 右上角：保存到生词本按钮 */}
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleSaveWord}
                className="absolute top-3 right-3 shadow-lg"
                size="small"
              >
                保存
              </Button>
            </div>
          </div>
        </>
      )}
      
      {/* 生成图片按钮（未生成时显示） */}
      {!showImage && (
        <>
          <Divider className="my-4" />
          <div className="text-center py-6">
            <Button
              type="dashed"
              icon={<PlusOutlined />}
              onClick={handleGenerateImage}
              loading={imageLoading}
              size="large"
            >
              生成 AI 图片
            </Button>
          </div>
        </>
      )}
    </Card>
  )
}

export default WordCard
