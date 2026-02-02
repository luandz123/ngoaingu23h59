import React, { useState } from 'react';
import { 
  Heart, Star, Clock, FileText, CheckCircle, 
  ChevronDown, ChevronRight, PlayCircle, Lock, 
  MoreHorizontal, RotateCcw, Youtube, FileQuestion,
  User as UserIcon, BookOpen, PenTool, Edit3, Layers
} from 'lucide-react';
import { User } from '../types';

interface MyCourseDetailProps {
  onBack: () => void;
  user: User;
  onLessonSelect: (lessonId: string) => void;
}

export const MyCourseDetail: React.FC<MyCourseDetailProps> = ({ onBack, user, onLessonSelect }) => {
  const [activeTab, setActiveTab] = useState('content');
  const [expandedSections, setExpandedSections] = useState<string[]>(['part2']);
  const [showFullDesc, setShowFullDesc] = useState(true);

  const toggleSection = (id: string) => {
    setExpandedSections(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
      
      {/* Left Column - Main Content */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Header Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
                <button onClick={onBack} className="text-gray-500 hover:text-gray-900 mr-2 md:hidden">
                    <ChevronRight size={24} className="rotate-180" />
                </button>
                <h1 className="text-2xl font-bold text-[#B71C1C] flex-1 mr-4">
                    Luyện thi TOEIC (Nghe - Đọc) cấp tốc mục tiêu 700-850+ (2026)
                </h1>
                <button className="p-2 bg-pink-50 rounded-full text-primary hover:bg-pink-100 transition">
                    <Heart fill="currentColor" size={20} />
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-6 border-b border-gray-200">
                {['Nội dung', 'Bình luận', 'Đánh giá'].map((tab) => (
                    <button
                        key={tab}
                        className={`pb-3 font-bold text-sm transition-colors relative ${
                            (tab === 'Nội dung' && activeTab === 'content') 
                            ? 'text-gray-900' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        {tab}
                        {tab === 'Nội dung' && activeTab === 'content' && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600"></span>
                        )}
                    </button>
                ))}
            </div>

            {/* Description */}
            <div className="mt-6">
                <div className={`text-sm text-gray-700 leading-relaxed space-y-2 ${!showFullDesc && 'line-clamp-3'}`}>
                    <p>
                        <span className="font-bold text-blue-600">Luyện thi TOEIC (Nghe - Đọc) cấp tốc mục tiêu 700-850+:</span> Khóa học được <span className="font-bold text-blue-600">thiết kế tinh gọn</span> nhưng đầy đủ; cung cấp tất tần tật các <span className="font-bold text-blue-600">MẸO, chiến lược làm bài nhanh & hiệu quả</span> nhất cho từng PART. Hệ thống kiến thức, bài tập sát đề thi thật, giọng đọc trong khóa học giống y hệt trong bài thi TOEIC New Format thật. Ngoài ra, khóa học được cập nhật mới nhất, <span className="font-bold text-red-600">theo xu hướng ra đề mới nhất năm 2026</span>, đảm bảo sát đề thi thật của các em nhất.
                    </p>
                </div>
                <button 
                    onClick={() => setShowFullDesc(!showFullDesc)}
                    className="text-primary text-sm font-semibold mt-2 hover:underline flex items-center"
                >
                    {showFullDesc ? 'Ẩn bớt' : 'Xem thêm'} <ChevronDown size={14} className={`ml-1 transform ${showFullDesc ? 'rotate-180' : ''}`} />
                </button>
            </div>
        </div>

        {/* Recent Lesson */}
        <div className="space-y-2">
            <h3 className="font-bold text-gray-800 text-sm">Bài học gần đây</h3>
            <div 
                onClick={() => onLessonSelect('lesson-1')}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition cursor-pointer group"
            >
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-primary font-bold text-xs border border-gray-200">
                             <div className="text-center leading-none">
                                <span className="block text-lg">15</span>
                                <span className="text-[8px] uppercase">Video</span>
                             </div>
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                            <PlayCircle size={14} className="text-primary" />
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800 group-hover:text-primary transition-colors">Practice 3</h4>
                        <p className="text-xs text-gray-500">1 bài giảng</p>
                    </div>
                </div>
                <div className="flex items-center text-green-500 gap-2">
                    <CheckCircle size={20} fill="currentColor" className="text-white bg-green-500 rounded-full" />
                </div>
            </div>
        </div>

        {/* Curriculum List */}
        <div className="space-y-2">
             <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-800 text-sm">Danh sách bài học</h3>
                <div className="relative w-64">
                    <input 
                        type="text" 
                        placeholder="Tìm kiếm Đề thi - Bài học tại đây" 
                        className="w-full pl-4 pr-10 py-1.5 text-sm border border-gray-200 rounded-full bg-white focus:outline-none focus:ring-1 focus:ring-primary/50"
                    />
                    <SearchIcon className="absolute right-3 top-1.5 text-gray-400" size={16} />
                </div>
             </div>
             
             {/* Part 1 */}
             <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button 
                    onClick={() => toggleSection('part1')}
                    className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition"
                >
                    <div className="flex items-center gap-3">
                        {expandedSections.includes('part1') ? <ChevronDown size={20} className="text-primary" /> : <ChevronRight size={20} className="text-gray-400" />}
                        <div className="text-left">
                            <h4 className="font-bold text-gray-800 text-sm">PART 1: Mô tả tranh (6 câu)</h4>
                            <p className="text-xs text-gray-500 mt-1">5 Bài Giảng / 14 Bài Thi Online</p>
                        </div>
                    </div>
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
                        <FileText size={18} />
                    </div>
                </button>
             </div>

             {/* Part 2 */}
             <div className="bg-orange-50/50 rounded-xl border border-orange-100 overflow-hidden">
                <button 
                    onClick={() => toggleSection('part2')}
                    className="w-full flex items-center justify-between p-4 hover:bg-orange-50 transition"
                >
                    <div className="flex items-center gap-3">
                        {expandedSections.includes('part2') ? <ChevronDown size={20} className="text-primary" /> : <ChevronRight size={20} className="text-gray-400" />}
                        <div className="text-left">
                            <h4 className="font-bold text-gray-800 text-sm">PART 2: Hỏi đáp (25 câu)</h4>
                            <p className="text-xs text-gray-500 mt-1">7 Bài Giảng / 18 Bài Thi Online</p>
                        </div>
                    </div>
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
                        <FileText size={18} />
                    </div>
                </button>

                {expandedSections.includes('part2') && (
                    <div className="bg-white">
                        {/* Lesson Item 1 */}
                        <div 
                            onClick={() => onLessonSelect('lesson-2-1')}
                            className="flex items-center p-3 pl-12 border-t border-gray-100 hover:bg-gray-50 cursor-pointer"
                        >
                            <div className="w-10 h-10 bg-white border-2 border-primary rounded-full flex items-center justify-center text-[10px] font-bold text-primary mr-3 flex-shrink-0">
                                01
                                <span className="block text-[6px] absolute mt-5">FREE</span>
                            </div>
                            <div className="flex-1">
                                <h5 className="text-sm font-semibold text-gray-800">Tổng quan về TOEIC PART 2 và kĩ năng xử lí dạng bài Wh-questions (1)</h5>
                                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><Youtube size={12} /> 1 bài giảng</p>
                            </div>
                            <div className="mr-2 text-green-500">
                                <CheckCircle size={18} fill="currentColor" className="text-white bg-green-500 rounded-full" />
                            </div>
                        </div>

                         {/* Lesson Item 2 */}
                         <div 
                             onClick={() => onLessonSelect('lesson-2-2')}
                             className="flex items-center p-3 pl-12 border-t border-gray-100 hover:bg-gray-50 cursor-pointer"
                        >
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm mr-3 flex-shrink-0">
                                02
                            </div>
                            <div className="flex-1">
                                <h5 className="text-sm font-semibold text-gray-800">Thi Online: Luyện tập bộ câu hỏi về dạng bài Wh-questions (Đề số 01)</h5>
                                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><Clock size={12} /> 10 Câu hỏi</p>
                            </div>
                            <div className="mr-2 text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded">
                                6 Điểm
                            </div>
                        </div>
                        
                        {/* Fill-in-Blank Lesson */}
                        <div 
                             onClick={() => onLessonSelect('fill-in-blank-1')}
                             className="flex items-center p-3 pl-12 border-t border-gray-100 hover:bg-gray-50 cursor-pointer bg-red-50/30"
                        >
                            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 font-bold text-sm mr-3 flex-shrink-0">
                                <Edit3 size={18} />
                            </div>
                            <div className="flex-1">
                                <h5 className="text-sm font-semibold text-gray-800">Luyện nghe điền từ Part 1 (1)</h5>
                                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><Clock size={12} /> 20 Câu hỏi</p>
                            </div>
                            <div className="mr-2 text-rose-500 text-xs font-bold bg-rose-50 px-2 py-1 rounded border border-rose-100">
                                Mới
                            </div>
                        </div>

                        {/* Vocabulary Flashcard Lesson */}
                        <div 
                             onClick={() => onLessonSelect('vocab-1')}
                             className="flex items-center p-3 pl-12 border-t border-gray-100 hover:bg-gray-50 cursor-pointer bg-blue-50/30"
                        >
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm mr-3 flex-shrink-0">
                                <Layers size={18} />
                            </div>
                            <div className="flex-1">
                                <h5 className="text-sm font-semibold text-gray-800">Từ vựng TOEIC - Day 1 - Part 1</h5>
                                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><Clock size={12} /> 49 Từ</p>
                            </div>
                            <div className="mr-2 text-blue-500 text-xs font-bold bg-blue-50 px-2 py-1 rounded border border-blue-100">
                                Flashcard
                            </div>
                        </div>
                    </div>
                )}
             </div>
        </div>

      </div>

      {/* Right Column - Sidebar */}
      <div className="space-y-6">
        
        {/* Course Overview Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
            {/* Decoration placeholder */}
            <div className="absolute top-0 right-0 w-20 h-20 opacity-20 pointer-events-none">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 0C50 27.6142 27.6142 50 0 50C27.6142 50 50 72.3858 50 100C50 72.3858 72.3858 50 100 50C72.3858 50 50 27.6142 50 0Z" fill="#FFD700"/></svg>
            </div>

            <h3 className="font-bold text-red-700 mb-4 text-base">Tổng quan khóa học</h3>
            
            <div className="flex items-center gap-1 mb-4 text-sm">
                <span className="font-bold text-gray-800 mr-1">4.8</span>
                {[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-yellow-400 fill-current" />)}
            </div>

            <div className="border-t border-b border-gray-100 py-4 space-y-3 text-sm text-gray-600">
                <p>Cấu trúc khóa học:</p>
                <ul className="list-none pl-1 space-y-1 text-gray-800 font-medium">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span> Hơn 70 bài giảng</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span> Hơn 100 bài thi</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span> bài tập online</li>
                </ul>

                <div className="flex items-start gap-2 mt-4">
                    <Clock size={16} className="text-gray-400 mt-0.5" />
                    <p>Thời hạn khoá học: <span className="text-gray-900">6 tháng kể từ ngày kích hoạt</span></p>
                </div>
                <div className="flex items-start gap-2">
                    <RotateCcw size={16} className="text-gray-400 mt-0.5" />
                    <p>Thời gian: <span className="text-gray-900">6 tháng</span></p>
                </div>
            </div>

            <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Bạn còn: <span className="font-bold text-gray-900">141 Ngày, 15:27:36</span></p>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <p className="mt-3 flex items-center gap-2 text-green-600 font-bold text-sm">
                    <CheckCircle size={16} /> Đã tham gia
                </p>
            </div>

            <button className="w-full bg-[#B71C1C] hover:bg-[#D32F2F] text-white font-bold py-3 rounded-lg mt-4 shadow-md transition">
                Bảo lưu
            </button>
        </div>

        {/* User Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
                <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover border border-gray-200" />
                <div className="overflow-hidden">
                    <h4 className="font-bold text-gray-900 truncate">{user.name}</h4>
                    <p className="text-xs text-gray-500 truncate">nguyenvanluan25032005@gmail.com</p>
                </div>
            </div>
            
            <div className="space-y-3 pt-3 border-t border-gray-100 text-sm">
                <div className="flex items-center gap-2">
                    <div className="p-1 bg-yellow-100 rounded text-yellow-600"><Star size={14} fill="currentColor" /></div>
                    <span className="text-gray-600">Điểm kinh nghiệm:</span>
                    <span className="font-bold text-gray-900">800</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="p-1 bg-orange-100 rounded text-orange-600"><Clock size={14} /></div>
                    <span className="text-gray-600">Bài học gần đây:</span>
                    <span className="font-bold text-red-600">Practice 3</span>
                </div>
            </div>
        </div>

        {/* Utilities */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
             <h3 className="font-bold text-[#B71C1C] mb-4 text-base">Tiện ích</h3>
             <div className="space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                    <BookOpen className="text-gray-500" size={20} />
                    <span className="text-gray-600 flex-1 text-sm">Tài liệu:</span>
                    <span className="font-bold text-[#B71C1C]">727</span>
                </div>
                <div className="flex items-center gap-3">
                    <PenTool className="text-gray-500" size={20} />
                    <span className="text-gray-600 flex-1 text-sm">Ghi chú:</span>
                    <span className="font-bold text-[#B71C1C]">0</span>
                </div>
             </div>
        </div>

      </div>

      {/* Decorative Fish/New Year element (Optional mimic) */}
      <div className="fixed bottom-20 left-10 w-40 h-40 pointer-events-none hidden xl:block opacity-80 z-0">
         <img src="https://emojigraph.org/media/apple/carp-streamer_1f38f.png" className="w-full h-full object-contain drop-shadow-xl" alt="Decor" />
      </div>
    </div>
  );
};

// Helper Search Icon
const SearchIcon = ({ size, className }: { size: number, className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);
