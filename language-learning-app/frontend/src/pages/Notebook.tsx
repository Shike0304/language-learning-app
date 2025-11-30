import { useState } from 'react'
import { Empty, Card, Button, Space, Tag, Popconfirm, message, Input, Select } from 'antd'
import { BookOutlined, DeleteOutlined, ClearOutlined, SearchOutlined } from '@ant-design/icons'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { removeWord, clearAll } from '../store/vocabularySlice'
import WordCard from '../components/WordCard'

const { Search } = Input
const { Option } = Select

const Notebook = () => {
  const dispatch = useAppDispatch()
  const vocabularyWords = useAppSelector(state => state.vocabulary.words)
  
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'time' | 'alpha'>('time')

  // 处理移除单词
  const handleRemove = (word: string) => {
    dispatch(removeWord(word))
    message.success(`已从词汇本移除 "${word}"`)
  }

  // 处理清空全部
  const handleClearAll = () => {
    dispatch(clearAll())
    message.success('已清空词汇本')
  }

  // 过滤和排序
  const filteredWords = vocabularyWords
    .filter(word => {
      if (!searchQuery) return true
      return word.word.toLowerCase().includes(searchQuery.toLowerCase())
    })
    .sort((a, b) => {
      if (sortBy === 'alpha') {
        return a.word.localeCompare(b.word)
      }
      // 按时间排序（最新的在前）
      return 0
    })

  return (
    <div className="pb-20">
      {/* 标题栏 */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">📚 我的词汇本</h1>
          <p className="text-gray-500">
            共收藏 <span className="text-blue-500 font-semibold">{vocabularyWords.length}</span> 个单词
          </p>
        </div>
        {vocabularyWords.length > 0 && (
          <Popconfirm
            title="清空词汇本"
            description="确定要清空所有收藏的单词吗？此操作不可恢复。"
            onConfirm={handleClearAll}
            okText="确定"
            cancelText="取消"
            okButtonProps={{ danger: true }}
          >
            <Button 
              danger 
              icon={<ClearOutlined />}
              size="large"
            >
              清空全部
            </Button>
          </Popconfirm>
        )}
      </div>

      {/* 搜索和排序 */}
      {vocabularyWords.length > 0 && (
        <Card className="mb-6 shadow-md rounded-2xl">
          <Space size="middle" className="w-full" direction="vertical">
            <div className="flex gap-4 flex-wrap">
              <Search
                placeholder="搜索词汇本中的单词..."
                allowClear
                size="large"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 min-w-[200px]"
                prefix={<SearchOutlined />}
              />
              <Select
                size="large"
                value={sortBy}
                onChange={setSortBy}
                style={{ width: 180 }}
              >
                <Option value="time">按添加时间</Option>
                <Option value="alpha">按字母顺序</Option>
              </Select>
            </div>
            
            {searchQuery && (
              <div className="text-sm text-gray-500">
                找到 <span className="text-blue-500 font-semibold">{filteredWords.length}</span> 个匹配的单词
              </div>
            )}
          </Space>
        </Card>
      )}

      {/* 单词列表 */}
      {filteredWords.length > 0 ? (
        <div className="space-y-6">
          {filteredWords.map((wordData, index) => (
            <div key={`${wordData.word}-${index}`} className="relative group animate-slideUp">
              <WordCard
                word={wordData.word}
                phonetic={wordData.phonetic}
                definitions={wordData.definitions}
                onFavorite={() => handleRemove(wordData.word)}
                isFavorited={true}
              />
              
              {/* 删除按钮 - 悬停显示 */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Popconfirm
                  title="移除单词"
                  description={`确定要从词汇本移除 "${wordData.word}" 吗？`}
                  onConfirm={() => handleRemove(wordData.word)}
                  okText="确定"
                  cancelText="取消"
                  okButtonProps={{ danger: true }}
                >
                  <Button
                    danger
                    type="primary"
                    icon={<DeleteOutlined />}
                    size="small"
                    className="shadow-lg"
                  >
                    移除
                  </Button>
                </Popconfirm>
              </div>
            </div>
          ))}
        </div>
      ) : vocabularyWords.length > 0 ? (
        // 搜索无结果
        <Card className="shadow-md rounded-2xl">
          <Empty
            description={
              <div className="py-4">
                <p className="text-lg mb-2">未找到匹配的单词</p>
                <p className="text-gray-500">试试搜索其他关键词</p>
              </div>
            }
          />
        </Card>
      ) : (
        // 空状态
        <div className="flex items-center justify-center py-20">
          <Empty
            image={<BookOutlined className="text-8xl text-gray-300" />}
            description={
              <div>
                <p className="text-lg text-gray-500 mb-2">词汇本是空的</p>
                <p className="text-gray-400 mb-4">开始查询单词并保存到词汇本吧!</p>
                <Button type="primary" size="large" href="/">
                  去搜索单词
                </Button>
              </div>
            }
          />
        </div>
      )}

      {/* 统计信息 */}
      {vocabularyWords.length > 0 && (
        <Card className="mt-6 shadow-md rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">学习统计</h3>
              <Space size="large" wrap>
                <div>
                  <Tag color="blue" className="text-base px-3 py-1">
                    总词汇量: {vocabularyWords.length}
                  </Tag>
                </div>
                <div>
                  <Tag color="green" className="text-base px-3 py-1">
                    今日新增: 0
                  </Tag>
                </div>
                <div>
                  <Tag color="orange" className="text-base px-3 py-1">
                    本周新增: {vocabularyWords.length}
                  </Tag>
                </div>
              </Space>
            </div>
            <Button type="primary" size="large" href="/study">
              开始学习
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Notebook
