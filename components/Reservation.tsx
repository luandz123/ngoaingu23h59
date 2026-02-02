import React from 'react';
import { User } from '../types';
import { ChevronRight, Home, Calendar } from 'lucide-react';

interface ReservationProps {
  user: User;
  onBack: () => void;
}

const NOT_RESERVED_COURSES = [
  {
    id: '1',
    title: 'Bổ trợ kĩ năng Nghe - Luyện Nghe điền từ TOEIC',
    thumbnail: 'https://picsum.photos/seed/toeiclisten/200/120',
    deadline: '17/06/2026'
  },
  {
    id: '2',
    title: 'Flashcard TOEIC: Học và ghi nhớ từ vựng TOEIC trọng điểm (2026)',
    thumbnail: 'https://picsum.photos/seed/toeicflash/200/120',
    deadline: '17/06/2026'
  },
  {
    id: '3',
    title: 'Luyện thi TOEIC (Nghe - Đọc) cấp tốc mục tiêu 700-850+ (2026)',
    thumbnail: 'https://picsum.photos/seed/toeicfull/200/120',
    deadline: '17/06/2026'
  }
];

const RESERVED_COURSES = [
  {
    id: '4',
    title: 'Luyện bộ đề TOEIC NEW FORMAT sát đề thi thật',
    thumbnail: 'https://picsum.photos/seed/toeicnew/200/120',
    reservedUntil: '12/03/2026',
    reservedAt: '11/01/2026'
  },
  {
    id: '5',
    title: 'Luyện thi TOEIC (Nói - Viết)',
    thumbnail: 'https://picsum.photos/seed/toeicsw/200/120',
    reservedUntil: '15/03/2026',
    reservedAt: '14/01/2026'
  }
];

export const Reservation: React.FC<ReservationProps> = ({ user, onBack }) => {
  return (
    <div className="max-w-7xl mx-auto pb-10">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <button onClick={onBack} className="hover:text-primary flex items-center gap-1">
              Trang chủ
          </button>
          <ChevronRight size={14} />
          <span className="text-[#B71C1C] font-bold">Bảo lưu</span>
      </div>

      <div className="space-y-8">
        {/* Section 1: Chưa bảo lưu */}
        <div>
           <h2 className="text-lg font-bold text-gray-900 mb-1">Chưa bảo lưu ({NOT_RESERVED_COURSES.length} khóa)</h2>
           <p className="text-sm text-gray-500 italic mb-4">Bạn sẽ được bảo lưu 1 lần duy nhất với từng khóa trong vòng 60 ngày</p>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {NOT_RESERVED_COURSES.map(course => (
                  <div key={course.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-[#B71C1C] focus:ring-[#B71C1C]" />
                      <div className="flex gap-3 flex-1 min-w-0">
                          <img src={course.thumbnail} alt="" className="w-24 h-16 object-cover rounded-lg shrink-0" />
                          <div className="flex-1 min-w-0 flex flex-col justify-center">
                              <p className="text-[10px] font-bold text-[#B71C1C] mb-1">Hết hạn: {course.deadline}</p>
                              <h3 className="text-xs font-bold text-gray-800 line-clamp-2 leading-tight">{course.title}</h3>
                          </div>
                      </div>
                  </div>
              ))}
           </div>
        </div>

        {/* Section 2: Đang bảo lưu */}
        <div>
           <h2 className="text-lg font-bold text-gray-900 mb-4">Đang bảo lưu ({RESERVED_COURSES.length} khóa)</h2>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {RESERVED_COURSES.map(course => (
                  <div key={course.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-[#B71C1C] focus:ring-[#B71C1C]" />
                      <div className="flex gap-3 flex-1 min-w-0">
                          <img src={course.thumbnail} alt="" className="w-24 h-16 object-cover rounded-lg shrink-0" />
                          <div className="flex-1 min-w-0 flex flex-col justify-center">
                              <p className="text-[10px] font-bold text-[#B71C1C] mb-0.5">Bảo lưu đến: {course.reservedUntil}</p>
                              <p className="text-[10px] text-gray-500 mb-1">Ngày bảo lưu: {course.reservedAt}</p>
                              <h3 className="text-xs font-bold text-gray-800 line-clamp-2 leading-tight">{course.title}</h3>
                          </div>
                      </div>
                  </div>
              ))}
           </div>
        </div>

        {/* Section 3: Đã bảo lưu */}
        <div>
           <h2 className="text-lg font-bold text-gray-900 mb-4">Đã bảo lưu (0 khóa)</h2>
           <div className="text-sm text-gray-500 italic">Không có khóa học nào.</div>
        </div>
      </div>
    </div>
  );
};
