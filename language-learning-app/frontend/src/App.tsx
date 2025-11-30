import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Search from './pages/Search'
import Notebook from './pages/Notebook'
import Study from './pages/Study'
import Settings from './pages/Settings'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Search />} />
        <Route path="search" element={<Search />} />
        <Route path="notebook" element={<Notebook />} />
        <Route path="study" element={<Study />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}

export default App
