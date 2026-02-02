import React, { useState } from 'react';
import { 
  Heart, Star, Clock, FileText, CheckCircle, 
  ChevronDown, ChevronRight, PlayCircle, Lock, 
  ShoppingCart, Youtube, Video
} from 'lucide-react';
import { Course } from '../types';
import { formatCurrency } from '../constants';

interface CoursePreviewProps {
  course: Course;
  onBack: () => void;
  onBuy: () => void;
}

export const CoursePreview: React.FC<CoursePreviewProps> = ({ course, onBack, onBuy }) => {
  const [activeTab, setActiveTab] = useState('content');
  const [expandedSections, setExpandedSections] = useState<string[]>(['section1']);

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
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
            {/* Tet Decor */}
            <div className="absolute top-0 left-0 opacity-10 w-32">
                 <img src="https://png.pngtree.com/png-clipart/20230105/original/pngtree-vietnamese-tet-year-of-the-cat-png-image_8874636.png" alt="decor" />
            </div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <button onClick={onBack} className="text-gray-500 hover:text-gray-900 mr-2 md:hidden">
                        <ChevronRight size={24} className="rotate-180" />
                    </button>
                    <h1 className="text-2xl font-bold text-[#B71C1C] flex-1">
                        {course.title}
                    </h1>
                </div>

                {/* Tabs */}
                <div className="flex gap-6 border-b border-gray-200 mt-6">
                    {['Nội dung', 'Bình luận', 'Đánh giá'].map((tab) => (
                        <button
                            key={tab}
                            className={`pb-3 font-bold text-sm transition-colors relative ${
                                (tab === 'Nội dung' && activeTab === 'content') 
                                ? 'text-[#B71C1C]' 
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            {tab}
                            {tab === 'Nội dung' && activeTab === 'content' && (
                                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#B71C1C]"></span>
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>

        {/* Curriculum List */}
        <div className="space-y-4">
             <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-800 text-sm uppercase text-[#B71C1C]">Danh sách bài học</h3>
                <div className="relative w-64">
                    <input 
                        type="text" 
                        placeholder="Tìm kiếm Đề thi - Bài học tại đây" 
                        className="w-full pl-4 pr-10 py-2 text-sm border border-gray-200 rounded-full bg-white focus:outline-none focus:ring-1 focus:ring-primary/50"
                    />
                </div>
             </div>
             
             {/* Section 1 */}
             <div className="bg-[#FFF8E1] rounded-xl border border-orange-200 overflow-hidden">
                <button 
                    onClick={() => toggleSection('section1')}
                    className="w-full flex items-center justify-between p-4 bg-[#FFECB3] hover:bg-[#FFE082] transition"
                >
                    <div className="flex items-center gap-3">
                        {expandedSections.includes('section1') ? <ChevronDown size={20} className="text-[#B71C1C]" /> : <ChevronRight size={20} className="text-gray-500" />}
                        <div className="text-left">
                            <h4 className="font-bold text-gray-900 text-sm uppercase">CHỮA ĐỀ THI MINH HỌA VÀO LỚP 10 NĂM HỌC 2025-2026 (THEO CHƯƠNG TRÌNH MỚI)</h4>
                            <p className="text-xs text-gray-600 mt-1">3 Bài giảng / 3 Bài thi Online</p>
                        </div>
                    </div>
                    <div className="p-1.5 text-blue-600">
                        <FileText size={18} />
                    </div>
                </button>

                {expandedSections.includes('section1') && (
                    <div className="bg-white divide-y divide-gray-100">
                        {/* Item 1 - Free */}
                        <div className="flex items-start p-4 hover:bg-gray-50 transition cursor-pointer">
                            <div className="mr-3 flex flex-col items-center">
                                <div className="w-8 h-8 rounded-full bg-[#B71C1C] text-white flex items-center justify-center font-bold text-xs">01</div>
                                <span className="text-[10px] text-[#B71C1C] font-bold border border-[#B71C1C] px-1 rounded mt-1 bg-white">FREE</span>
                            </div>
                            <div className="flex-1">
                                <h5 className="text-sm font-semibold text-gray-800">Đề thi minh họa tuyển sinh vào lớp 10 năm học 2025-2026: Sở giáo dục và đào tạo Hà Nội</h5>
                                <div className="flex items-center gap-3 mt-1.5">
                                    <span className="text-xs text-gray-500 flex items-center gap-1"><FileText size={12} /> 1 Tài liệu</span>
                                    <span className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12} /> 40 Câu hỏi</span>
                                </div>
                            </div>
                            <div className="text-gray-400 self-center">-</div>
                        </div>

                         {/* Item 2 - Free */}
                         <div className="flex items-start p-4 hover:bg-gray-50 transition cursor-pointer">
                            <div className="mr-3 flex flex-col items-center">
                                <div className="w-8 h-8 rounded-full bg-[#B71C1C] text-white flex items-center justify-center font-bold text-xs">02</div>
                                <span className="text-[10px] text-[#B71C1C] font-bold border border-[#B71C1C] px-1 rounded mt-1 bg-white">FREE</span>
                            </div>
                            <div className="flex-1">
                                <h5 className="text-sm font-semibold text-gray-800">Chữa đề thi minh họa tuyển sinh vào lớp 10 năm học 2025-2026: Sở giáo dục và đào tạo Hà Nội</h5>
                                <div className="flex items-center gap-3 mt-1.5">
                                    <span className="text-xs text-gray-500 flex items-center gap-1"><PlayCircle size={12} /> 1 Bài giảng</span>
                                </div>
                            </div>
                            <div className="text-gray-400 self-center">-</div>
                        </div>

                         {/* Item 3 - Locked */}
                         <div className="flex items-start p-4 hover:bg-gray-50 transition cursor-pointer">
                            <div className="mr-3 flex flex-col items-center">
                                <div className="w-8 h-8 rounded-full bg-[#B71C1C] text-white flex items-center justify-center font-bold text-xs">03</div>
                            </div>
                            <div className="flex-1 opacity-70">
                                <h5 className="text-sm font-semibold text-gray-800">Đề thi minh họa tuyển sinh vào lớp 10 năm học 2025-2026: Sở giáo dục và đào tạo Hải Phòng</h5>
                                <div className="flex items-center gap-3 mt-1.5">
                                    <span className="text-xs text-gray-500 flex items-center gap-1"><FileText size={12} /> 1 Tài liệu</span>
                                    <span className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12} /> 40 Câu hỏi</span>
                                </div>
                            </div>
                            <div className="text-gray-400 self-center"><Lock size={16} /></div>
                        </div>

                        {/* Item 4 - Video Locked */}
                         <div className="flex items-start p-4 hover:bg-gray-50 transition cursor-pointer">
                            <div className="mr-3 flex flex-col items-center">
                                <div className="w-8 h-8 rounded-full bg-[#B71C1C] text-white flex items-center justify-center font-bold text-xs">04</div>
                                <span className="text-[10px] text-[#B71C1C] font-bold border border-[#B71C1C] px-1 rounded mt-1 bg-white">VIDEO</span>
                            </div>
                            <div className="flex-1 opacity-70">
                                <h5 className="text-sm font-semibold text-gray-800">Chữa đề thi minh họa tuyển sinh vào lớp 10 năm học 2025-2026: Sở giáo dục và đào tạo Hải Phòng</h5>
                                <div className="flex items-center gap-3 mt-1.5">
                                    <span className="text-xs text-gray-500 flex items-center gap-1"><PlayCircle size={12} /> 1 Bài giảng</span>
                                    <span className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12} /> 1 Bài thi Online</span>
                                </div>
                            </div>
                            <div className="text-gray-400 self-center"><Lock size={16} /></div>
                        </div>
                        
                        {/* Item 5 - Locked */}
                         <div className="flex items-start p-4 hover:bg-gray-50 transition cursor-pointer">
                            <div className="mr-3 flex flex-col items-center">
                                <div className="w-8 h-8 rounded-full bg-[#B71C1C] text-white flex items-center justify-center font-bold text-xs">05</div>
                            </div>
                            <div className="flex-1 opacity-70">
                                <h5 className="text-sm font-semibold text-gray-800">Đề thi minh họa tuyển sinh vào lớp 10 năm học 2025-2026: Sở giáo dục và đào tạo TP.HCM</h5>
                                <div className="flex items-center gap-3 mt-1.5">
                                    <span className="text-xs text-gray-500 flex items-center gap-1"><FileText size={12} /> 1 Tài liệu</span>
                                    <span className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12} /> 40 Câu hỏi</span>
                                </div>
                            </div>
                            <div className="text-gray-400 self-center"><Lock size={16} /></div>
                        </div>
                    </div>
                )}
             </div>

             {/* Section 2 */}
             <div className="bg-[#FFF8E1] rounded-xl border border-orange-200 overflow-hidden opacity-80">
                <button 
                    onClick={() => toggleSection('section2')}
                    className="w-full flex items-center justify-between p-4 bg-[#FFECB3] hover:bg-[#FFE082] transition"
                >
                    <div className="flex items-center gap-3">
                        {expandedSections.includes('section2') ? <ChevronDown size={20} className="text-[#B71C1C]" /> : <ChevronRight size={20} className="text-gray-500" />}
                        <div className="text-left">
                            <h4 className="font-bold text-gray-900 text-sm uppercase">BỘ ĐỀ DỰ ĐOÁN - PHÁT TRIỂN ĐỀ THI MINH HỌA NĂM HỌC 2025-2026</h4>
                            <p className="text-xs text-gray-600 mt-1">14 Bài giảng / 59 Bài thi Online</p>
                        </div>
                    </div>
                    <div className="p-1.5 text-blue-600">
                        <FileText size={18} />
                    </div>
                </button>
             </div>
        </div>

      </div>

      {/* Right Column - Sidebar */}
      <div className="space-y-6">
        
        {/* Course Overview Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
             {/* Tet Lantern */}
            <div className="absolute top-2 right-4 w-12 opacity-80 pointer-events-none">
                <img src="https://cdn-icons-png.flaticon.com/512/1792/1792842.png" alt="Lantern" className="w-full" />
            </div>

            <h3 className="font-bold text-[#B71C1C] mb-4 text-base">Tổng quan khóa học</h3>
            
            <div className="flex items-center gap-1 mb-4 text-sm">
                <span className="font-bold text-yellow-500 mr-1 text-lg">5.0</span>
                {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-yellow-400 fill-current" />)}
            </div>

            <div className="border-t border-b border-gray-100 py-4 space-y-4 text-sm text-gray-700">
                <div className="flex items-start gap-3">
                    <div className="p-1 bg-gray-100 rounded text-gray-500"><ShoppingCart size={16} /></div>
                    <div>
                        <p className="text-gray-500 text-xs">Học phí:</p>
                        <p className="text-[#B71C1C] font-bold text-lg">{formatCurrency(course.price || 850000)}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <div className="p-1 bg-gray-100 rounded text-gray-500"><Clock size={16} /></div>
                    <div>
                        <p className="text-gray-500 text-xs">Thời hạn khoá học:</p>
                        <p className="text-gray-800 text-xs leading-relaxed">Hạn đến khi kỳ thi vào 10 năm 2025 kết thúc</p>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                    <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 shadow-sm transition">
                        Thêm vào <ShoppingCart size={16} />
                    </button>
                    <button 
                        onClick={onBuy}
                        className="bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 rounded-lg text-sm shadow-sm transition"
                    >
                        MUA NGAY
                    </button>
                </div>
                <button className="w-full bg-[#D50000] hover:bg-[#B71C1C] text-white font-bold py-2.5 rounded-lg shadow-sm transition uppercase text-sm">
                    Kích hoạt khoá học
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
