import React from 'react';
import { Search, ShoppingCart, Bell, Youtube, Flame, BookOpen, Search as SearchIcon, Sun, Menu, User as UserIcon, UserCircle, FileText, Calendar } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  onSearch: (query: string) => void;
  toggleSidebar: () => void;
  user: User | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onProfileClick: () => void;
  onOrderHistoryClick: () => void;
  onReservationClick: () => void;
}

const HeaderTool = ({ icon, label, color }: { icon: React.ReactNode, label: string, color?: string }) => (
  <button className="flex items-center space-x-2 text-gray-600 hover:bg-white hover:shadow-sm px-3 py-1.5 rounded-full transition-all">
    <span className={color}>{icon}</span>
    <span className="text-sm font-semibold text-gray-600">{label}</span>
  </button>
);

export const Header: React.FC<HeaderProps> = ({ onSearch, toggleSidebar, user, onOpenAuth, onLogout, onProfileClick, onOrderHistoryClick, onReservationClick }) => {
  return (
    <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm py-4 px-6 md:px-8 flex flex-col md:flex-row items-center gap-4 justify-between border-b border-transparent">
      
      {/* Mobile Menu & Search */}
      <div className="flex items-center w-full md:w-auto gap-4">
        <button onClick={toggleSidebar} className="md:hidden text-gray-600">
            <Menu size={24} />
        </button>
        <div className="relative flex-grow md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="text-gray-400" size={18} />
            </div>
            <input
            type="text"
            placeholder="Tìm kiếm..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full border-none bg-white shadow-sm focus:ring-2 focus:ring-primary/20 focus:outline-none text-sm placeholder-gray-400"
            />
        </div>
      </div>

      {/* Quick Links */}
      <div className="hidden xl:flex items-center space-x-2">
        <HeaderTool icon={<Youtube size={18} />} label="Khóa học" color="text-teal-500" />
        <HeaderTool icon={<Flame size={18} />} label="Hot combo" color="text-orange-500" />
        <HeaderTool icon={<BookOpen size={18} />} label="Tài liệu" color="text-pink-500" />
        <HeaderTool icon={<SearchIcon size={18} />} label="Tra từ" color="text-blue-500" />
      </div>

      {/* User Actions */}
      <div className="flex items-center space-x-3 md:space-x-4 self-end md:self-auto">
        <button className="flex items-center px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-xs font-bold hover:bg-pink-200 transition">
             <div className="w-5 h-5 rounded-full border-2 border-pink-500 flex items-center justify-center mr-1">
                <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
             </div>
             Story
        </button>

        <button className="p-2 text-yellow-500 bg-white rounded-full shadow-sm hover:shadow-md transition">
            <Sun size={20} />
        </button>
        
        <button className="p-2 text-blue-500 bg-white rounded-full shadow-sm hover:shadow-md transition relative">
            <ShoppingCart size={20} />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <button className="p-2 text-orange-500 bg-white rounded-full shadow-sm hover:shadow-md transition relative">
            <Bell size={20} />
        </button>

        {user ? (
          <div className="relative group">
            <button className="w-9 h-9 rounded-full overflow-hidden shadow-md border-2 border-white cursor-pointer">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </button>
            {/* Simple dropdown */}
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all z-50 transform origin-top-right">
                <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-bold text-gray-900 truncate">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">Học viên</p>
                </div>
                
                <button 
                    onClick={onProfileClick}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm font-medium flex items-center gap-2"
                >
                    <UserCircle size={16} /> Trang cá nhân
                </button>

                 <button 
                    onClick={() => {}} 
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm font-medium flex items-center gap-2"
                >
                    <BookOpen size={16} /> Khóa học của tôi
                </button>

                <button 
                    onClick={onOrderHistoryClick}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm font-medium flex items-center gap-2"
                >
                    <FileText size={16} /> Lịch sử đơn hàng
                </button>

                <button 
                    onClick={onReservationClick}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm font-medium flex items-center gap-2"
                >
                    <Calendar size={16} /> Bảo lưu
                </button>
                
                 <button 
                    onClick={() => {}} 
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm font-medium flex items-center gap-2"
                >
                    <BookOpen size={16} /> Quản lý sách
                </button>

                <button 
                    onClick={onLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 text-sm font-medium border-t border-gray-50 mt-1"
                >
                    Đăng xuất
                </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={onOpenAuth}
            className="w-9 h-9 bg-red-500 rounded-full flex items-center justify-center text-white shadow-md hover:bg-red-600 transition"
          >
            <UserIcon size={20} />
          </button>
        )}
      </div>
    </header>
  );
};