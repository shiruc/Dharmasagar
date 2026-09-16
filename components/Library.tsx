import React, { useState } from 'react';
import { Scripture } from '../types';
import { ArrowLeft, Book, Scroll, Star, Search, Sparkles, Loader2 } from 'lucide-react';
import { fetchScriptureText } from '../services/geminiService';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

const MOCK_SCRIPTURES: Scripture[] = [
  {
    id: 'gita',
    title: 'Bhagavad Gita',
    category: 'Granth',
    description: 'The song of God. A 700-verse Hindu scripture that is part of the epic Mahabharata.',
    content: ''
  },
  {
    id: 'hanuman-chalisa',
    title: 'Hanuman Chalisa',
    category: 'Chalisa',
    description: 'A devotional hymn dedicated to Lord Hanuman by Tulsidas.',
    content: ''
  },
  {
    id: 'rigveda',
    title: 'Rigveda',
    category: 'Veda',
    description: 'The oldest known Vedic Sanskrit text.',
    content: ''
  },
  {
    id: 'gayatri-mantra',
    title: 'Gayatri Mantra',
    category: 'Mantra',
    description: 'A highly revered mantra from the Rig Veda.',
    content: ''
  },
  {
    id: 'shiv-tandav',
    title: 'Shiva Tandava Stotram',
    category: 'Stotra',
    description: 'A hymn of praise in the Hindu tradition that describes Shiva\'s power and beauty.',
    content: ''
  },
  {
    id: 'ramayana',
    title: 'Ramayana',
    category: 'Granth',
    description: 'The great ancient Indian epic narrating the life of Rama, the prince of Ayodhya.',
    content: ''
  }
];

interface LibraryProps {
  onRead: (scripture: Scripture) => void;
}

export const Library: React.FC<LibraryProps> = ({ onRead }) => {
  const [filter, setFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchingAI, setIsSearchingAI] = useState(false);

  const categories = ['All', 'Granth', 'Veda', 'Chalisa', 'Mantra', 'Stotra', 'Aarti'];

  const filteredScriptures = MOCK_SCRIPTURES.filter(s => {
    const matchesFilter = filter === 'All' || s.category === filter;
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleAISearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearchingAI(true);
    const generatedScripture: Scripture = {
      id: `ai-${Date.now()}`,
      title: searchQuery,
      category: 'Generated',
      description: 'Sourced from the collective wisdom of Dharma.',
      content: ''
    };
    onRead(generatedScripture);
    setIsSearchingAI(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Sacred Library</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore the ancient wisdom of the ages. From the Vedas to daily prayers, find solace and knowledge here.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-10">
        <div className="relative flex items-center">
          <Search className="absolute left-4 text-orange-400" size={20} />
          <input
            type="text"
            placeholder="Search for any scripture, aarti, chalisa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-orange-100 focus:border-orange-500 focus:ring-0 outline-none shadow-sm transition-all"
          />
          {searchQuery && filteredScriptures.length === 0 && (
             <button
                onClick={handleAISearch}
                disabled={isSearchingAI}
                className="absolute right-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-full flex items-center shadow-md transition-colors disabled:opacity-70"
             >
                {isSearchingAI ? <Loader2 size={16} className="animate-spin mr-2" /> : <Sparkles size={16} className="mr-2" />}
                Ask AI to Fetch
             </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              filter === cat
                ? 'bg-orange-600 text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-orange-50 border border-orange-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredScriptures.map((item) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={item.id} 
              onClick={() => onRead(item)}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-orange-100 overflow-hidden cursor-pointer flex flex-col h-full"
            >
              <div className="h-40 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <Book className="text-orange-400 opacity-80 group-hover:scale-110 transition-transform duration-500" size={56} />
              </div>
              <div className="p-6 flex flex-col flex-grow relative">
                <div className="absolute -top-6 right-4 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center">
                   <Star className="text-orange-300 group-hover:text-yellow-500 transition-colors" size={24} fill="currentColor" />
                </div>
                <div className="flex items-center justify-between mb-3 mt-2">
                  <span className="text-xs font-semibold tracking-wider uppercase text-orange-700 bg-orange-100 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 font-serif group-hover:text-orange-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">
                  {item.description}
                </p>
                <div className="flex items-center text-orange-600 font-bold text-sm mt-auto group-hover:translate-x-1 transition-transform">
                  <span>Read Now</span>
                  <Scroll size={16} className="ml-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredScriptures.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="text-orange-500" size={40} />
          </div>
          <h3 className="text-2xl font-serif text-gray-800 mb-2">Not in our static collection</h3>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">
            Click "Ask AI to Fetch" in the search bar above, and DharmaGuru will retrieve "{searchQuery}" for you.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

interface ReaderProps {
  scripture: Scripture;
  onBack: () => void;
}

export const Reader: React.FC<ReaderProps> = ({ scripture, onBack }) => {
  const [content, setContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  React.useEffect(() => {
    let isMounted = true;

    const loadContent = async () => {
      setIsLoading(true);
      try {
        const text = await fetchScriptureText(scripture.title, scripture.category);
        if (isMounted) {
          setContent(text);
        }
      } catch (e) {
        if (isMounted) setContent('Failed to load text.');
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadContent();
    return () => { isMounted = false; };
  }, [scripture]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-4xl mx-auto px-4 py-8"
    >
      <button 
        onClick={onBack}
        className="flex items-center text-gray-500 hover:text-orange-600 mb-8 transition-colors font-medium"
      >
        <ArrowLeft size={20} className="mr-2" />
        Back to Library
      </button>

      <div className="bg-white rounded-3xl shadow-xl border border-orange-100 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-10 md:p-14 border-b border-orange-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
          <div className="relative z-10">
            <span className="block text-center text-orange-600 font-bold tracking-widest uppercase text-sm mb-4">
              {scripture.category}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-center text-gray-900 leading-tight">
              {scripture.title}
            </h1>
          </div>
        </div>
        
        <div className="p-8 md:p-14">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="animate-spin text-orange-500 mb-4" size={40} />
              <p className="text-gray-500 italic font-serif text-lg">Summoning the sacred texts...</p>
            </div>
          ) : (
            <div className="prose prose-orange prose-lg max-w-none font-serif text-gray-800 leading-loose">
              <Markdown>{content}</Markdown>
            </div>
          )}
        </div>

        <div className="bg-gray-50 p-8 text-center border-t border-gray-100">
          <p className="text-sm text-gray-500 italic">
            End of text. Ask "DharmaGuru" for further interpretation or verses.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

