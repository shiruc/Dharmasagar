import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Library, Reader } from './components/Library';
import { Gallery } from './components/Gallery';
import { GuruChat } from './components/GuruChat';
import { PageView, Scripture } from './types';
import { AnimatePresence } from 'motion/react';

function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(PageView.HOME);
  const [currentScripture, setCurrentScripture] = useState<Scripture | null>(null);

  const navigateTo = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleReadScripture = (scripture: Scripture) => {
    setCurrentScripture(scripture);
    setCurrentPage(PageView.READER);
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    switch (currentPage) {
      case PageView.HOME:
        return <Home key="home" onNavigate={navigateTo} />;
      case PageView.LIBRARY:
        return <Library key="library" onRead={handleReadScripture} />;
      case PageView.READER:
        if (!currentScripture) return <Library key="library-fallback" onRead={handleReadScripture} />;
        return <Reader key="reader" scripture={currentScripture} onBack={() => navigateTo(PageView.LIBRARY)} />;
      case PageView.GALLERY:
        return <Gallery key="gallery" />;
      case PageView.GURU:
        return <GuruChat key="guru" />;
      default:
        return <Home key="home-default" onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-amber-50 font-sans text-stone-800 flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>

      <footer className="bg-stone-900 text-stone-400 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h3 className="text-white font-serif font-bold text-lg mb-4">DharmaSagar</h3>
            <p className="mb-4">Connecting seekers to the timeless ocean of spirituality through technology and tradition.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li className="hover:text-orange-500 cursor-pointer" onClick={() => navigateTo(PageView.HOME)}>Home</li>
              <li className="hover:text-orange-500 cursor-pointer" onClick={() => navigateTo(PageView.LIBRARY)}>Library</li>
              <li className="hover:text-orange-500 cursor-pointer" onClick={() => navigateTo(PageView.GALLERY)}>Gallery</li>
              <li className="hover:text-orange-500 cursor-pointer" onClick={() => navigateTo(PageView.GURU)}>Guru AI</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Daily Mantra</h4>
            <p className="italic">"Om Shanti Shanti Shanti"</p>
            <p className="mt-2 text-xs">Peace in body, speech, and mind.</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-stone-800 text-center text-xs">
          © {new Date().getFullYear()} DharmaSagar. All rights reserved. Images provided by Unsplash for demo purposes.
        </div>
      </footer>
    </div>
  );
}

export default App;
