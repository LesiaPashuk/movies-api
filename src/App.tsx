import { useState } from 'react';
import { Routes, Route, Navigate, HashRouter } from 'react-router-dom';
import { CreateCard } from './components/create-card/CreateCard';
import { CardList } from './components/list-of-cards/CardList';
import { InfoCard } from './components/infoCard/InfoCard';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

function App() {
  // 1. Lifted state: This is the bridge between Navbar and CardList
  const [searchValue, setSearchValue] = useState("");

  return (
    <HashRouter>
      <div className="flex min-h-screen flex-col bg-slate-950 selection:bg-cyan-500/30"> 
        
        {/* 2. Pass search state to Navbar for the input field */}
        <Navbar searchValue={searchValue} setSearchValue={setSearchValue} />

        <main className="flex-grow">
          <Routes>
            {/* 3. Pass search value to CardList to filter the movie grid */}
            <Route path="/" element={<CardList searchValue={searchValue} />} />

            <Route path="/create-card" element={<CreateCard />} />

            <Route path="/movie/:id" element={<InfoCard />} />

            {/* 404 Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;