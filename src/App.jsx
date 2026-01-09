import './App.css'
import { HashRouter, Routes, Route } from 'react-router-dom';
import { CreateCard } from './components/create-card/CreateCard'
import { CardList } from './components/list-of-cards/CardList'
import { InfoCard } from './components/infoCard/InfoCard'

function App() {
  return (
    /* Using HashRouter for better compatibility with static hosting like GitHub Pages */
    <HashRouter>
      {/* 1. Global Wrapper for consistent premium background */}
      <div className="min-h-screen bg-[#050505] selection:bg-[#a50606]/30 selection:text-[#ff4b2b]">
        

        <Routes>
          <Route path='/' element={<CardList />} />
          <Route path="/create-card" element={<CreateCard />} />
          <Route path='/:id' element={<InfoCard />} />
        </Routes>

        {/* 3. Global Decorative Noise Overlay (Optional for that high-end texture) */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[9999] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>
    </HashRouter>
  )
}

export default App