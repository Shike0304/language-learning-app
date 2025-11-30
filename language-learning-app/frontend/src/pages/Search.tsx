import { useState, useEffect } from 'react'
import { Input, Card, Tag, Space, Empty, Spin, Button, message } from 'antd'
import { SearchOutlined, ClockCircleOutlined, FireOutlined, ClearOutlined } from '@ant-design/icons'
import WordCard from '../components/WordCard'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleWord } from '../store/vocabularySlice'
import { 
  getSearchHistory, 
  getPopularWords, 
  saveSearchHistory,
  clearSearchHistory,
  WordData,
} from '../utils/mockData'
import { lookupWord } from '../services/dictionaryService'

const Search = () => {
  const dispatch = useAppDispatch()
  const vocabularyWords = useAppSelector(state => state.vocabulary.words)
  
  const [query, setQuery] = useState('')
  const [wordData, setWordData] = useState<WordData | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [notFound, setNotFound] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [searchHistory, setSearchHistory] = useState<string[]>(getSearchHistory())
  const [popularWords] = useState<string[]>(getPopularWords())

  // 处理搜索
  const handleSearch = async (searchQuery: string) => {
    const trimmedQuery = searchQuery.trim()
    
    if (!trimmedQuery) {
      setWordData(null)
      setNotFound(false)
      setErrorMessage('')
      return
    }

    // 显示加载状态
    setIsSearching(true)
    setNotFound(false)
    setErrorMessage('')

    try {
      // 调用真实 API
      const result = await lookupWord(trimmedQuery)
      
      setWordData(result)
      setNotFound(false)
      // 保存到搜索历史
      saveSearchHistory(result.word)
      setSearchHistory(getSearchHistory())
      
    } catch (error) {
      setWordData(null)
      setNotFound(true)
      setErrorMessage(error instanceof Error ? error.message : '查询失败')
      console.error('Search error:', error)
      
    } finally {
      setIsSearching(false)
    }
  }

  // 输入变化时触发搜索
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(query)
    }, 500) // 防抖：500ms 后才搜索（API 调用需要更长时间）

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  // 点击历史记录或推荐词
  const handleQuickSearch = (word: string) => {
    setQuery(word)
  }

  // 清空搜索历史
  const handleClearHistory = () => {
    clearSearchHistory()
    setSearchHistory([])
    message.success('搜索历史已清空')
  }

  // 处理收藏
  const handleFavorite = () => {
    if (!wordData) return
    
    dispatch(toggleWord(wordData))
    const isFavorited = vocabularyWords.some(w => w.word === wordData.word)
    
    if (isFavorited) {
      message.success(`已从词汇本移除 "${wordData.word}"`)
    } else {
      message.success(`已添加到词汇本 "${wordData.word}"`)
    }
  }
  
  // 检查当前单词是否已收藏
  const isFavorited = wordData ? vocabularyWords.some(w => w.word === wordData.word) : false

  return (
    <div className="pb-20">
      {/* 搜索框 */}
      <div className="mb-8">
        <Input
          size="large"
          placeholder="输入单词开始学习... 试试 'hello', 'success', 'explore'"
          prefix={<SearchOutlined className="text-gray-400" />}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onPressEnter={() => handleSearch(query)}
          className="rounded-full shadow-md hover:shadow-lg transition-shadow"
          style={{ height: '56px', fontSize: '16px' }}
          allowClear
        />
      </div>

      {/* 加载状态 */}
      {isSearching && (
        <div className="text-center py-20 animate-fadeIn">
          <Spin size="large" />
          <p className="text-gray-500 mt-4 animate-pulse">正在查询单词...</p>
        </div>
      )}

      {/* 搜索结果 - 添加淡入动画 */}
      {!isSearching && wordData && (
        <div className="animate-slideUp">
          <WordCard
            word={wordData.word}
            wordTranslation={wordData.wordTranslation}
            phonetic={wordData.phonetic}
            pronunciation={wordData.pronunciation}
            definitions={wordData.definitions}
            audioUrl={wordData.audioUrl}
            aiImageUrl={wordData.aiImageUrl}
            onFavorite={handleFavorite}
            isFavorited={isFavorited}
          />
        </div>
      )}

      {/* 未找到结果 */}
      {!isSearching && notFound && (
        <Card className="shadow-md rounded-2xl animate-fadeIn">
          <Empty
            description={
              <div className="py-4">
                <p className="text-lg mb-2 font-medium text-red-500">
                  {errorMessage || `未找到 "${query}"`}
                </p>
                <p className="text-gray-500 mb-4">
                  {errorMessage.includes('拼写') 
                    ? '请检查拼写是否正确' 
                    : '试试搜索其他单词吧'
                  }
                </p>
                <Space wrap>
                  <span className="text-gray-400">推荐搜索：</span>
                  {popularWords.slice(0, 3).map(word => (
                    <Tag 
                      key={word} 
                      color="blue"
                      className="cursor-pointer hover:scale-105 transition-transform"
                      onClick={() => handleQuickSearch(word)}
                    >
                      {word}
                    </Tag>
                  ))}
                </Space>
              </div>
            }
          />
        </Card>
      )}

      {/* 空状态：显示历史和推荐 */}
      {!isSearching && !query && !wordData && (
        <div className="space-y-6">
          {/* 搜索历史 */}
          {searchHistory.length > 0 && (
            <Card className="shadow-md rounded-2xl hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <ClockCircleOutlined className="text-blue-500 text-xl mr-2" />
                  <h3 className="text-lg font-semibold mb-0">最近搜索</h3>
                </div>
                <Button 
                  type="text" 
                  size="small"
                  icon={<ClearOutlined />}
                  onClick={handleClearHistory}
                  className="text-gray-400 hover:text-red-500"
                >
                  清空
                </Button>
              </div>
              <Space wrap size="middle">
                {searchHistory.map((word, index) => (
                  <Tag
                    key={`${word}-${index}`}
                    className="cursor-pointer hover:scale-105 hover:shadow-md transition-all px-4 py-2 text-base"
                    onClick={() => handleQuickSearch(word)}
                  >
                    {word}
                  </Tag>
                ))}
              </Space>
            </Card>
          )}

          {/* 热门推荐 */}
          <Card className="shadow-md rounded-2xl hover:shadow-lg transition-shadow">
            <div className="flex items-center mb-4">
              <FireOutlined className="text-orange-500 text-xl mr-2" />
              <h3 className="text-lg font-semibold mb-0">热门单词</h3>
            </div>
            <Space wrap size="middle">
              {popularWords.map((word) => (
                <Tag
                  key={word}
                  color="orange"
                  className="cursor-pointer hover:scale-110 hover:shadow-md transition-all px-4 py-2 text-base"
                  onClick={() => handleQuickSearch(word)}
                >
                  {word}
                </Tag>
              ))}
            </Space>
          </Card>

          {/* 提示文案 */}
          <div className="text-center py-12 text-gray-400">
            <SearchOutlined className="text-6xl mb-4 opacity-50 animate-pulse" />
            <p className="text-lg font-medium">输入单词开始学习吧!</p>
            <p className="text-sm mt-2">使用真实词典 API，支持海量英文单词查询</p>
            <p className="text-xs mt-1 text-gray-300">提供详细释义、音标、例句及真人发音</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Search
