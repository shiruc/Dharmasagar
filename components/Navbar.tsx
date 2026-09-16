import React from 'react';
import { PageView } from '../types';
import { BookOpen, Image as ImageIcon, Sparkles, Home, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { page: PageView.HOME, label: 'Sanctuary', icon: <Home size={20} /> },
    { page: PageView.LIBRARY, label: 'Scriptures', icon: <BookOpen size={20} /> },
    { page: PageView.GALLERY, label: 'Darshan', icon: <ImageIcon size={20} /> },
    { page: PageView.GURU, label: 'Ask Guru', icon: <Sparkles size={20} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate(PageView.HOME)}>
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white mr-2">
              <span className="font-serif font-bold text-lg">🕉️</span>
            </div>
            <span className="font-serif text-2xl font-bold text-gray-800 tracking-tight">
              Dharma<span className="text-orange-600">Sagar</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => onNavigate(item.page)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors duration-200 ${
                  currentPage === item.page
                    ? 'text-orange-600 bg-orange-50 font-medium'
                    : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50/50'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-orange-600 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-orange-100 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  onNavigate(item.page);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium ${
                  currentPage === item.page
                    ? 'text-orange-600 bg-orange-50'
                    : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
