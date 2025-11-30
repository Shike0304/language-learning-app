import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout as AntLayout } from 'antd'
import { SearchOutlined, BookOutlined, ReadOutlined, SettingOutlined } from '@ant-design/icons'

const { Header, Content, Footer } = AntLayout

const Layout = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = [
    { key: 'search', icon: <SearchOutlined />, label: 'Search', path: '/search' },
    { key: 'notebook', icon: <BookOutlined />, label: 'Notebook', path: '/notebook' },
    { key: 'study', icon: <ReadOutlined />, label: 'Study', path: '/study' },
  ]

  const currentPath = location.pathname === '/' ? '/search' : location.pathname

  return (
    <AntLayout className="min-h-screen">
      <Header className="bg-white shadow-md flex items-center justify-between px-8">
        <div className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
          📚 单词学习
        </div>
        <button
          onClick={() => navigate('/settings')}
          className="p-2 hover:bg-gray-100 rounded-full transition"
        >
          <SettingOutlined className="text-xl" />
        </button>
      </Header>

      <Content className="p-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </Content>

      <Footer className="bg-white border-t fixed bottom-0 left-0 right-0 p-0">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center flex-1 h-full transition ${
                currentPath === item.path
                  ? 'text-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs mt-1">{item.label}</span>
            </button>
          ))}
        </div>
      </Footer>
    </AntLayout>
  )
}

export default Layout
