import { useState, useEffect, useCallback } from 'react'
import { Empty, Button, Progress, Tag, Space, Card, message } from 'antd'
import { 
  ReadOutlined, 
  LeftOutlined, 
  RightOutlined, 
  CheckOutlined, 
  QuestionOutlined, 
  CloseOutlined,
  SoundOutlined,
  TrophyOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleMastered, incrementReviewCount } from '../store/vocabularySlice'

const Study = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const vocabularyWords = useAppSelector(state => state.vocabulary.words)
  
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [studyMode, setStudyMode] = useState<'all' | 'learning'>('all')
  const [sessionStats, setSessionStats] = useState({
    correct: 0,
    uncertain: 0,
    wrong: 0,
  })

  // 根据学习模式筛选单词
  const studyWords = studyMode === 'learning' 
    ? vocabularyWords.filter(w => !w.mastered)
    : vocabularyWords

  const currentWord = studyWords[currentIndex]
  const totalWords = studyWords.length
  const progress = totalWords > 0 ? Math.round(((currentIndex + 1) / totalWords) * 100) : 0

  // 翻转卡片
  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  // 上一个单词
  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setIsFlipped(false)
    }
  }, [currentIndex])

  // 下一个单词
  const handleNext = useCallback(() => {
    if (currentIndex < totalWords - 1) {
      setCurrentIndex(currentIndex + 1)
      setIsFlipped(false)
    }
  }, [currentIndex, totalWords])

  // 学习标记
  const handleMark = (result: 'correct' | 'uncertain' | 'wrong') => {
    if (!currentWord) return

    // 更新统计
    setSessionStats(prev => ({
      ...prev,
      [result]: prev[result] + 1,
    }))

    // 增加复习次数
    dispatch(incrementReviewCount(currentWord.word))

    // 如果标记为"已掌握"，更新掌握状态
    if (result === 'correct' && !currentWord.mastered) {
      dispatch(toggleMastered(currentWord.word))
      message.success(`太棒了！"${currentWord.word}" 已标记为已掌握 🎉`)
    }

    // 自动翻转回正面并跳到下一个
    setIsFlipped(false)
    if (currentIndex < totalWords - 1) {
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1)
      }, 300)
    } else {
      // 学习完成
      message.success({
        content: '🎉 恭喜完成本次学习！',
        duration: 3,
      })
    }
  }

  // 键盘快捷键
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrevious()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      } else if (e.key === ' ') {
        e.preventDefault()
        handleFlip()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [handlePrevious, handleNext])

  // 播放发音（模拟）
  const handlePlayAudio = () => {
    message.info('语音功能开发中...')
    // TODO: 接入真实TTS API
  }

  // 切换学习模式
  const handleModeChange = (mode: 'all' | 'learning') => {
    setStudyMode(mode)
    setCurrentIndex(0)
    setIsFlipped(false)
    setSessionStats({ correct: 0, uncertain: 0, wrong: 0 })
  }

  // 空状态 - 没有单词
  if (vocabularyWords.length === 0) {
    return (
      <div className="pb-20">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">📖 闪卡学习</h1>
        </div>

        <div className="flex flex-col items-center justify-center py-20">
          <Empty
            image={<ReadOutlined className="text-8xl text-gray-300" />}
            description={
              <div className="mb-6">
                <p className="text-lg text-gray-500 mb-2">还没有可以学习的单词</p>
                <p className="text-gray-400">先在词汇本中添加一些单词吧!</p>
              </div>
            }
          />
          <Button 
            type="primary" 
            size="large" 
            className="rounded-full px-8"
            onClick={() => navigate('/notebook')}
          >
            前往词汇本
          </Button>
        </div>
      </div>
    )
  }

  // 空状态 - 筛选后没有单词
  if (studyWords.length === 0) {
    return (
      <div className="pb-20">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">📖 闪卡学习</h1>
        </div>

        <div className="flex flex-col items-center justify-center py-20">
          <Empty
            image={<TrophyOutlined className="text-8xl text-yellow-400" />}
            description={
              <div className="mb-6">
                <p className="text-lg text-gray-500 mb-2">🎉 太棒了！所有单词都已掌握</p>
                <p className="text-gray-400">可以学习新单词，或复习全部单词</p>
              </div>
            }
          />
          <Space>
            <Button 
              type="default" 
              size="large" 
              onClick={() => handleModeChange('all')}
            >
              复习全部
            </Button>
            <Button 
              type="primary" 
              size="large" 
              onClick={() => navigate('/notebook')}
            >
              添加新单词
            </Button>
          </Space>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-20">
      {/* 标题栏 */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">📖 闪卡学习</h1>
          <p className="text-gray-500">
            点击卡片翻转，使用 ← → 键切换单词
          </p>
        </div>

        {/* 学习模式切换 */}
        <Space>
          <Button
            type={studyMode === 'all' ? 'primary' : 'default'}
            onClick={() => handleModeChange('all')}
          >
            全部 ({vocabularyWords.length})
          </Button>
          <Button
            type={studyMode === 'learning' ? 'primary' : 'default'}
            onClick={() => handleModeChange('learning')}
          >
            学习中 ({vocabularyWords.filter(w => !w.mastered).length})
          </Button>
        </Space>
      </div>

      {/* 进度条 */}
      <Card className="mb-6 shadow-md rounded-2xl">
        <div className="flex items-center justify-between mb-3">
          <span className="text-gray-600 font-medium">
            学习进度: {currentIndex + 1} / {totalWords}
          </span>
          <span className="text-blue-500 font-semibold">{progress}%</span>
        </div>
        <Progress 
          percent={progress} 
          strokeColor={{
            '0%': '#108ee9',
            '100%': '#87d068',
          }}
          showInfo={false}
        />
      </Card>

      {/* 闪卡容器 */}
      <div className="flex items-center justify-center mb-24">
        <div className="w-full max-w-2xl perspective-1000">
          {/* 3D 翻转卡片 */}
          <div 
            className={`relative w-full h-[560px] cursor-pointer transition-transform duration-500 transform-style-3d ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
            onClick={handleFlip}
            style={{
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
            }}
          >
            {/* 正面 - 单词和图片 */}
            <Card
              className="absolute inset-0 backface-hidden shadow-2xl rounded-3xl border-2 border-blue-200"
              style={{
                backfaceVisibility: 'hidden',
              }}
            >
              <div className="h-full flex flex-col items-center justify-center p-8">
                {/* 单词 */}
                <h2 className="text-6xl font-bold text-gray-800 mb-6">
                  {currentWord.word}
                </h2>
                
                {/* 掌握标记 */}
                {currentWord.mastered && (
                  <Tag color="success" className="mb-4 text-base px-4 py-1">
                    <CheckOutlined /> 已掌握
                  </Tag>
                )}

                {/* 图片占位 */}
                <div className="w-64 h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mb-4">
                  <span className="text-8xl">📚</span>
                </div>

                {/* 提示文字 */}
                <p className="text-gray-400 text-sm">点击卡片查看释义</p>
              </div>
            </Card>

            {/* 背面 - 释义和例句 */}
            <Card
              className="absolute inset-0 backface-hidden shadow-2xl rounded-3xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <div className="h-full overflow-y-auto p-8">
                {/* 音标和发音 */}
                <div className="flex items-center justify-center mb-6">
                  <span className="text-2xl text-gray-600 mr-3">
                    {currentWord.phonetic || '/ˈwɜːrd/'}
                  </span>
                  <Button
                    type="primary"
                    shape="circle"
                    icon={<SoundOutlined />}
                    onClick={(e) => {
                      e.stopPropagation()
                      handlePlayAudio()
                    }}
                  />
                </div>

                {/* 释义 */}
                <div className="space-y-4">
                  {currentWord.definitions && currentWord.definitions.length > 0 ? (
                    currentWord.definitions.map((def: any, idx: number) => (
                      <div key={idx} className="bg-white rounded-xl p-4 shadow-sm">
                        <div className="mb-2">
                          <Tag color="blue">{def.partOfSpeech}</Tag>
                          <span className="text-lg font-medium text-gray-800">
                            {def.definition}
                          </span>
                        </div>
                        {def.example && (
                          <div className="text-gray-600 italic pl-4 border-l-2 border-gray-300">
                            "{def.example}"
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-gray-500 py-8">
                      暂无释义
                    </div>
                  )}
                </div>

                {/* 复习次数 */}
                <div className="mt-6 text-center text-sm text-gray-400">
                  已复习 {currentWord.reviewCount} 次
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* 控制按钮区 */}
      <div className="mt-16 flex flex-col items-center space-y-6">
        {/* 学习标记按钮 - 仅在背面显示 */}
        {isFlipped && (
          <div className="animate-slideUp">
            <Space size="large">
              <Button
                danger
                size="large"
                icon={<CloseOutlined />}
                onClick={() => handleMark('wrong')}
                className="px-6 h-12"
              >
                不熟悉
              </Button>
              <Button
                size="large"
                icon={<QuestionOutlined />}
                onClick={() => handleMark('uncertain')}
                className="px-6 h-12"
              >
                需复习
              </Button>
              <Button
                type="primary"
                size="large"
                icon={<CheckOutlined />}
                onClick={() => handleMark('correct')}
                className="px-6 h-12 bg-green-500 hover:bg-green-600"
              >
                已掌握
              </Button>
            </Space>
          </div>
        )}

        {/* 左右切换按钮 */}
        <Space size="large">
          <Button
            size="large"
            icon={<LeftOutlined />}
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="px-8 h-12"
          >
            上一个
          </Button>
          <Button
            size="large"
            onClick={handleNext}
            disabled={currentIndex === totalWords - 1}
            className="px-8 h-12"
          >
            下一个 <RightOutlined />
          </Button>
        </Space>
      </div>

      {/* 学习统计 */}
      {(sessionStats.correct > 0 || sessionStats.uncertain > 0 || sessionStats.wrong > 0) && (
        <Card className="mt-8 shadow-md rounded-2xl bg-gradient-to-r from-green-50 to-blue-50">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4">本次学习统计</h3>
            <Space size="large">
              <div>
                <div className="text-3xl font-bold text-green-500">{sessionStats.correct}</div>
                <div className="text-sm text-gray-600">已掌握</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-500">{sessionStats.uncertain}</div>
                <div className="text-sm text-gray-600">需复习</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-500">{sessionStats.wrong}</div>
                <div className="text-sm text-gray-600">不熟悉</div>
              </div>
            </Space>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Study
