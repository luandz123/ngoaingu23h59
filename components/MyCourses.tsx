import React, { useState, useEffect } from 'react';
import { Course } from '../types';
import { CourseCard } from './CourseCard';
import { courseService } from '../services/courseService';
import { Search, PlayCircle, RotateCcw } from 'lucide-react';

interface MyCoursesProps {
  onCourseSelect: (courseId: string) => void;
}

export const MyCourses: React.FC<MyCoursesProps> = ({ onCourseSelect }) => {
  const [activeTab, setActiveTab] = useState<'favorite' | 'activated' | 'inactive'>('activated');
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // In a real app, we would fetch based on user ID and tab
    courseService.getMyCourses().then(data => setCourses(data));
  }, []);

  const filteredCourses = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Last Activity Banner */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
        <div className="relative z-10">
          <p className="text-blue-600 font-medium mb-1 text-sm">Bạn vừa hoàn thành bài thi online</p>
          <h2 className="text-xl font-bold text-blue-900 mb-4">Khóa: Luyện thi TOEIC (Nghe - Đọc) cấp tốc mục tiêu 700-850+ (2026)</h2>
          <p className="text-gray-600 text-sm mb-6 border-b border-dashed border-blue-200 pb-4">
            Thi Online: Luyện tập bộ câu hỏi trọng điểm Part 1 (Đề số 06)
          </p>
          
          <div className="flex gap-3 justify-end">
            <button className="px-6 py-2.5 rounded-full border border-red-500 text-red-500 font-bold hover:bg-red-50 transition flex items-center gap-2 text-sm">
              <RotateCcw size={16} /> Xem lại bài
            </button>
            <button 
                onClick={() => onCourseSelect('mc3')}
                className="px-6 py-2.5 rounded-full bg-[#B71C1C] text-white font-bold hover:bg-[#D32F2F] transition flex items-center gap-2 shadow-lg shadow-red-900/20 text-sm"
            >
              Bài tiếp theo <PlayCircle size={16} /> 
            </button>
          </div>
        </div>
        {/* Decorative background element */}
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-50 rounded-full opacity-50 pointer-events-none"></div>
      </div>

      {/* Tabs */}
      <div>
        <div className="flex gap-8 border-b border-gray-200 mb-6 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('favorite')}
            className={`pb-3 font-bold text-lg transition-colors relative whitespace-nowrap ${activeTab === 'favorite' ? 'text-orange-500' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Yêu thích (1)
            {activeTab === 'favorite' && <span className="absolute bottom-0 left-0 w-full h-1 bg-orange-500 rounded-t-full"></span>}
          </button>
          <button 
            onClick={() => setActiveTab('activated')}
            className={`pb-3 font-bold text-lg transition-colors relative whitespace-nowrap ${activeTab === 'activated' ? 'text-orange-500' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Đã kích hoạt (3)
             {activeTab === 'activated' && <span className="absolute bottom-0 left-0 w-full h-1 bg-orange-500 rounded-t-full"></span>}
          </button>
          <button 
             onClick={() => setActiveTab('inactive')}
             className={`pb-3 font-bold text-lg transition-colors relative whitespace-nowrap ${activeTab === 'inactive' ? 'text-orange-500' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Chưa kích hoạt (0)
             {activeTab === 'inactive' && <span className="absolute bottom-0 left-0 w-full h-1 bg-orange-500 rounded-t-full"></span>}
          </button>
        </div>

        {/* Search within My Courses */}
        <div className="relative max-w-md mb-6">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="text-gray-400" size={18} />
             </div>
             <input
                type="text"
                placeholder="Tìm kiếm khóa học của tôi"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-full border-none bg-white shadow-sm focus:ring-2 focus:ring-primary/20 focus:outline-none text-sm placeholder-gray-400"
             />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
           {filteredCourses.map(course => (
             <CourseCard 
                key={course.id} 
                course={course} 
                hidePrice 
                showFavorite 
                onClick={() => onCourseSelect(course.id)} 
             />
           ))}
        </div>
      </div>
    </div>
  );
}