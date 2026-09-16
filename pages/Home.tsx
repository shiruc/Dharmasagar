import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { BookOpen, Sparkles, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DIVINE_BACKGROUNDS = [
  "https://upload.wikimedia.org/wikipedia/commons/a/a5/BhagavadGita-19th-century-Illustrated-Sanskrit-Chapter_1.20.21.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/0/02/Rigveda_MS2097.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/a/aa/Sri_Yantra_Correct_Colors_Johari_1974.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Diya_set_in_a_rangoli.jpg/1920px-Diya_set_in_a_rangoli.jpg"
];

interface HomeProps {
  onNavigate: (page: PageView) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % DIVINE_BACKGROUNDS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col min-h-screen"
    >
      {/* Hero Section */}
      <div className="relative h-[650px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-stone-900">
          <AnimatePresence mode="wait">
            <motion.img 
              key={bgIndex}
              initial={{ scale: 1.05, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.6 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              src={DIVINE_BACKGROUNDS[bgIndex]}
              alt="Spiritual Background" 
              className="w-full h-full object-cover filter blur-[2px] brightness-75"
            />
          </AnimatePresence>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-6"
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-orange-500/30 border border-orange-400/50 text-orange-100 text-sm font-semibold tracking-widest uppercase mb-4 backdrop-blur-md shadow-lg">
              Welcome to DharmaSagar
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-2xl"
          >
            Discover the Ocean of <span className="text-orange-400">Spirituality</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="text-lg md:text-xl text-gray-100 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md"
          >
            Immerse yourself in sacred scriptures, meditate on divine forms, and seek guidance from our AI spiritual companion.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
             <button 
                onClick={() => onNavigate(PageView.GURU)}
                className="w-full sm:w-auto px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold transition-all shadow-xl hover:shadow-orange-500/40 flex items-center justify-center transform hover:-translate-y-1"
             >
                <Sparkles className="mr-2" size={20}/>
                Ask the Guru
             </button>
             <button 
                onClick={() => onNavigate(PageView.LIBRARY)}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/40 rounded-full font-bold transition-all flex items-center justify-center shadow-xl transform hover:-translate-y-1"
             >
                Read Scriptures
             </button>
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <motion.div 
            whileHover={{ y: -8 }}
            onClick={() => onNavigate(PageView.LIBRARY)}
            className="group p-8 bg-white rounded-3xl shadow-sm border border-orange-100 hover:shadow-2xl transition-all duration-300 cursor-pointer"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-amber-50 rounded-2xl flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300 shadow-inner">
              <BookOpen size={32} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">Sacred Texts</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Access a vast collection of Granths, Vedas, Mantras, Aartis, and Chalisas. AI fetches texts on demand.
            </p>
            <div className="flex items-center text-orange-600 font-bold group-hover:translate-x-2 transition-transform">
              Explore Library <ArrowRight size={18} className="ml-2"/>
            </div>
          </motion.div>

          <motion.div 
             whileHover={{ y: -8 }}
             onClick={() => onNavigate(PageView.GALLERY)}
             className="group p-8 bg-white rounded-3xl shadow-sm border border-orange-100 hover:shadow-2xl transition-all duration-300 cursor-pointer"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-amber-50 rounded-2xl flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300 shadow-inner">
              <ImageIcon size={32} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">Divine Darshan</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Visualize the divine through a curated collection of beautiful spiritual imagery and temples.
            </p>
             <div className="flex items-center text-orange-600 font-bold group-hover:translate-x-2 transition-transform">
              View Gallery <ArrowRight size={18} className="ml-2"/>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -8 }}
            onClick={() => onNavigate(PageView.GURU)}
            className="group p-8 bg-white rounded-3xl shadow-sm border border-orange-100 hover:shadow-2xl transition-all duration-300 cursor-pointer"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-amber-50 rounded-2xl flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300 shadow-inner">
              <Sparkles size={32} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">AI Spiritual Guide</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Get answers to your spiritual questions, meanings of verses, and guidance from DharmaGuru.
            </p>
             <div className="flex items-center text-orange-600 font-bold group-hover:translate-x-2 transition-transform">
              Start Chat <ArrowRight size={18} className="ml-2"/>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Quote Section */}
      <div className="bg-gradient-to-r from-orange-900 to-stone-900 text-white py-24 px-4 text-center relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10"></div>
         <div className="max-w-4xl mx-auto relative z-10">
            <span className="text-8xl text-orange-500/40 font-serif absolute -top-8 left-1/2 -translate-x-1/2">"</span>
            <p className="text-3xl md:text-4xl font-serif leading-relaxed italic mb-8 mt-12">
              You have the right to work, but for the work's sake only. You have no right to the fruits of work. Desire for the fruits of work must never be your motive in working.
            </p>
            <p className="text-orange-400 font-bold uppercase tracking-widest text-sm">— Bhagavad Gita (2.47)</p>
         </div>
      </div>
    </motion.div>
  );
};
