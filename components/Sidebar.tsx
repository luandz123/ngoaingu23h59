import React from 'react';
import { CATEGORIES } from '../constants';
import { GraduationCap, LayoutGrid, Book, AlignLeft } from 'lucide-react';

interface SidebarProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ selectedCategory, onSelectCategory, isOpen }) => {
  return (
    <aside className={`fixed left-0 top-0 h-full bg-white shadow-xl z-40 w-72 transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:sticky md:top-0 md:h-screen flex flex-col`}>
      
      {/* Brand Logo Area */}
      <div className="p-6 flex flex-col items-center border-b border-gray-100">
        <div className="text-center">
            <h1 className="text-2xl font-extrabold text-primary" style={{ fontFamily: 'cursive' }}>ngoạingữ24h</h1>
            <p className="text-sm text-gray-500 font-medium">Cô Vũ Mai Phương</p>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="overflow-y-auto custom-scrollbar flex-1 py-4">
        <div className="px-4 mb-2">
           <button 
             onClick={() => onSelectCategory('my-courses')}
             className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors font-medium ${
               selectedCategory === 'my-courses' 
                 ? 'bg-red-50 text-primary font-bold' 
                 : 'text-gray-600 hover:bg-orange-50'
             }`}
           >
             <GraduationCap className={`mr-3 ${selectedCategory === 'my-courses' ? 'text-primary' : 'text-gray-500'}`} size={20} />
             Khoá học của tôi
           </button>
        </div>

        <div className="px-4">
          <div className="bg-secondary/30 rounded-lg p-1">
            <button className="flex items-center w-full px-4 py-3 bg-secondary text-primary font-bold rounded-md shadow-sm">
                <LayoutGrid className="mr-3" size={20} />
                Danh mục khoá học
            </button>
          </div>
        </div>

        <nav className="mt-4 px-2 space-y-1">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`w-full text-left px-6 py-3 text-xs font-bold uppercase tracking-wide transition-colors duration-200 border-l-4 ${
                selectedCategory === category.id
                  ? 'border-primary text-primary bg-red-50'
                  : 'border-transparent text-gray-500 hover:bg-gray-50 hover:text-gray-800'
              }`}
            >
              {category.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Footer / Socials (Optional placeholder) */}
      <div className="p-4 border-t border-gray-100 text-center text-xs text-gray-400">
        © 2024 NgoaiNgu24h
      </div>
    </aside>
  );
};