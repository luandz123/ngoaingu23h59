import React from 'react';
import { 
  User as UserType, 
  Course 
} from '../types';
import { 
  Edit3, Clock, FileText, CheckCircle, 
  PlayCircle, Calendar, ChevronRight, Home,
  BarChart2
} from 'lucide-react';

interface UserProfileProps {
  user: UserType;
  onBack: () => void;
}

// Mock Data
const RECENT_ACTIVITIES = [
  { id: 1, text: 'Bạn đã làm bài thi Thi Online: Luyện tập bộ câu hỏi trọng điểm Part 1 (Đề số 05) - Đúng: 4/6', time: '28-01 - 11:29', icon: 'exam' },
  { id: 2, text: 'Bạn đã làm bài tập Day 1 - Part 1 - Đúng: 4/49', time: '27-01 - 21:10', icon: 'flashcard' },
  { id: 3, text: 'Bạn đã làm bài tập Day 1 - Part 1 - Đúng: 17/49', time: '27-01 - 21:08', icon: 'flashcard' },
  { id: 4, text: 'Bạn đã làm bài tập Day 1 - Part 1 - Đúng: 19/49', time: '27-01 - 21:04', icon: 'flashcard' },
  { id: 5, text: 'Bạn đã làm bài tập Day 1 - Part 1 - Đúng: 10/49', time: '27-01 - 21:03', icon: 'flashcard' },
  { id: 6, text: 'Bạn đã làm bài tập Day 1 - Part 1 - Đúng: 8/49', time: '27-01 - 21:00', icon: 'flashcard' },
  { id: 7, text: 'Bạn đã làm bài thi Thi Online: Luyện tập bộ câu hỏi trọng điểm Part 1 (Đề số 07) - Đúng: 4/6', time: '27-01 - 20:29', icon: 'exam' },
  { id: 8, text: 'Bạn đã xem video Practice 3 - Luyện thi TOEIC (Nghe - Đọc) cấp tốc mục tiêu 700-850+ (2026)', time: '27-01 - 21:13', icon: 'video' },
];

const RECENT_TESTS = [
  { name: 'Thi Online: Luyện tập bộ câu hỏi trọng điểm Part 1 (Đề số 05)', date: '28/01/2026', result: '4/6' },
  { name: 'Thi Online: Luyện tập bộ câu hỏi trọng điểm Part 1 (Đề số 07)', date: '27/01/2026', result: '4/6' },
  { name: 'Thi Online: Photos of People (Đề số 01)', date: '27/01/2026', result: '7/10' },
  { name: 'Thi Online: Luyện tập bộ câu hỏi trọng điểm Part 1 (Đề số 06)', date: '24/01/2026', result: '5/6' },
  { name: 'Thi Online: Luyện tập bộ câu hỏi trọng điểm Part 1 (Đề số 05)', date: '24/01/2026', result: '5/6' },
];

const RECENT_LESSONS = [
  { name: 'Practice 3', date: '27/01/2026', duration: '12 phút' },
  { name: 'Practice 3', date: '26/01/2026', duration: '11 phút' },
  { name: 'Practice 2', date: '25/01/2026', duration: '1 phút' },
  { name: 'Practice 1', date: '25/01/2026', duration: '39 phút' },
  { name: 'Practice 2', date: '20/01/2026', duration: '14 phút' },
];

const COURSE_PROGRESS = [
  { 
    name: 'Bổ trợ kĩ năng Nghe - Luyện Nghe điền từ TOEIC', 
    thumbnail: 'https://picsum.photos/seed/toeiclisten/100/100',
    time: '1 giờ 4 phút 36 giây',
    completed: 1 
  },
  { 
    name: 'Flashcard TOEIC: Học và ghi nhớ từ vựng TOEIC trọng điểm (2026)', 
    thumbnail: 'https://picsum.photos/seed/toeicflash/100/100',
    time: '1 giờ 10 phút 7 giây',
    completed: 0 
  },
  { 
    name: 'Luyện thi TOEIC (Nghe - Đọc) cấp tốc mục tiêu 700-850+ (2026)', 
    thumbnail: 'https://picsum.photos/seed/toeicfull/100/100',
    time: '3 giờ 4 phút 12 giây',
    completed: 13 
  },
];

export const UserProfile: React.FC<UserProfileProps> = ({ user, onBack }) => {
  
  // Simple Chart Component
  const ActivityChart = () => {
    const dataPoints = [20, 40, 35, 60, 45, 10, 30, 35, 32, 70, 20, 30, 85, 20];
    const width = 800;
    const height = 150;
    const spacing = width / (dataPoints.length - 1);
    
    const points = dataPoints.map((val, idx) => `${idx * spacing},${height - val}`).join(' ');
    
    return (
      <div className="w-full overflow-x-auto">
        <div className="min-w-[600px] h-[200px] relative pt-6 pr-6">
            {/* Y Axis Labels */}
            <div className="absolute left-0 top-0 bottom-6 w-10 flex flex-col justify-between text-[10px] text-gray-400 font-bold">
                <span>05h30p</span>
                <span>04h00p</span>
                <span>02h30p</span>
                <span>01h00p</span>
                <span>00h30p</span>
                <span>00h15p</span>
                <span>00h00p</span>
            </div>
            
            {/* Chart Area */}
            <div className="ml-10 h-full border-l border-b border-gray-200 relative">
                 {/* Grid lines */}
                 {[0, 20, 40, 60, 80, 100].map(p => (
                     <div key={p} className="absolute w-full border-t border-gray-100" style={{ bottom: `${p}%` }}></div>
                 ))}

                 {/* SVG Line */}
                 <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                    <polyline 
                        fill="none" 
                        stroke="#00B0FF" 
                        strokeWidth="2" 
                        points={points} 
                        vectorEffect="non-scaling-stroke"
                    />
                    {dataPoints.map((val, idx) => (
                        <circle 
                            key={idx} 
                            cx={idx * (100 / (dataPoints.length - 1)) + '%'} 
                            cy={height - val} 
                            r="3" 
                            fill="#00B0FF" 
                            stroke="white" 
                            strokeWidth="1"
                        />
                    ))}
                 </svg>

                 {/* X Axis Labels */}
                 <div className="absolute top-full left-0 w-full flex justify-between text-[9px] text-gray-500 mt-2 font-bold">
                    {['11/01', '12/01', '13/01', '14/01', '15/01', '16/01', '17/01', '18/01', '19/01', '20/01', '21/01', '22/01', '23/01', '24/01'].map((d, i) => (
                        <span key={i}>{d}</span>
                    ))}
                 </div>
            </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto pb-10">
        
        {/* Breadcrumb */}
        <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
            <button onClick={onBack} className="hover:text-primary flex items-center gap-1">
                <Home size={14} /> Trang chủ
            </button>
            <ChevronRight size={14} />
            <span className="text-gray-900 font-bold">Trang cá nhân</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Left Sidebar */}
            <div className="lg:col-span-1 space-y-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-100 mb-3">
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    </div>
                    <h2 className="font-bold text-gray-900 text-lg">{user.name}</h2>
                    <p className="text-sm text-gray-500 mb-4 break-all">nguyenvanluan25032005@gmail.com</p>
                    <button className="bg-[#B71C1C] hover:bg-[#D32F2F] text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm transition">
                        <Edit3 size={14} /> Sửa thông tin
                    </button>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2 text-sm">
                        <Home size={16} className="text-[#B71C1C]" /> Tổng quan
                    </h3>
                    <div className="space-y-3">
                         {COURSE_PROGRESS.map((course, idx) => (
                             <div key={idx} className="flex gap-3 items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition border border-transparent hover:border-gray-100">
                                 <img src={course.thumbnail} className="w-12 h-8 object-cover rounded" alt="Thumb" />
                                 <p className="text-xs text-gray-700 font-medium line-clamp-2">{course.name}</p>
                             </div>
                         ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
                
                {/* Recent Activities */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <h3 className="font-bold text-gray-600 mb-4 flex items-center gap-2 text-sm uppercase">
                        <Clock size={16} /> Hoạt động gần đây
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto custom-scrollbar">
                        {RECENT_ACTIVITIES.map(act => (
                            <div key={act.id} className="border border-gray-200 rounded-lg p-3 hover:shadow-sm transition bg-white flex gap-3">
                                <div className="mt-1">
                                    {act.icon === 'exam' ? <FileText size={16} className="text-gray-400" /> : 
                                     act.icon === 'video' ? <PlayCircle size={16} className="text-gray-400" /> :
                                     <CheckCircle size={16} className="text-gray-400" />}
                                </div>
                                <div>
                                    <p className="text-xs text-gray-800 font-medium leading-relaxed">{act.text}</p>
                                    <p className="text-[10px] text-gray-400 mt-1">{act.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-3">
                        <button className="text-xs font-bold text-gray-500 hover:text-primary">Xem thêm</button>
                    </div>
                </div>

                {/* Online Chart */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                     <h3 className="font-bold text-gray-600 mb-4 flex items-center gap-2 text-sm uppercase">
                        <Clock size={16} /> Thời lượng online
                    </h3>
                    <ActivityChart />
                </div>

                {/* Recent Tests Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <h3 className="font-bold text-gray-600 mb-4 flex items-center gap-2 text-sm uppercase">
                        <FileText size={16} /> Bài kiểm tra gần đây
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left">
                            <thead className="text-gray-500 font-bold border-b border-gray-200">
                                <tr>
                                    <th className="py-2 pl-2">Tên</th>
                                    <th className="py-2 text-center">Ngày thực hiện</th>
                                    <th className="py-2 text-center">Kết quả (đúng/tổng số)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {RECENT_TESTS.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50 transition">
                                        <td className="py-3 pl-2 font-medium text-gray-800">{item.name}</td>
                                        <td className="py-3 text-center text-gray-600">{item.date}</td>
                                        <td className="py-3 text-center font-bold text-gray-800">{item.result}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                 {/* Recent Lessons Table */}
                 <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <h3 className="font-bold text-gray-600 mb-4 flex items-center gap-2 text-sm uppercase">
                        <PlayCircle size={16} /> Bài giảng gần đây
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left">
                            <thead className="text-gray-500 font-bold border-b border-gray-200">
                                <tr>
                                    <th className="py-2 pl-2">Tên</th>
                                    <th className="py-2 text-center">Ngày xem cuối cùng</th>
                                    <th className="py-2 text-center">Tổng số phút</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {RECENT_LESSONS.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50 transition">
                                        <td className="py-3 pl-2 font-medium text-gray-800">{item.name}</td>
                                        <td className="py-3 text-center text-gray-600">{item.date}</td>
                                        <td className="py-3 text-center font-bold text-gray-800">{item.duration}</td>
                                    </tr>
                                ))}
                                <tr>
                                    <td colSpan={3} className="py-2 text-center">
                                        <button className="text-xs font-bold text-gray-500 hover:text-primary mt-2">Xem thêm</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Empty Translations Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <h3 className="font-bold text-gray-600 mb-4 flex items-center gap-2 text-sm uppercase">
                        <FileText size={16} /> Bài tập dịch gần đây
                    </h3>
                     <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left">
                            <thead className="text-gray-500 font-bold border-b border-gray-200">
                                <tr>
                                    <th className="py-2 pl-2 w-2/3">Nội dung</th>
                                    <th className="py-2 text-center">Ngày thực hiện</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colSpan={2} className="py-8 text-center text-gray-400 italic">Chưa có dữ liệu</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Course Progress Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <h3 className="font-bold text-gray-600 mb-4 flex items-center gap-2 text-sm uppercase">
                        <BarChart2 size={16} /> Tiến độ khoá học
                    </h3>
                     <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left">
                            <thead className="text-gray-500 font-bold border-b border-gray-200">
                                <tr>
                                    <th className="py-2 pl-2 w-[40%]">Tên khoá học</th>
                                    <th className="py-2 text-center w-[40%]">Thời lượng Online</th>
                                    <th className="py-2 text-center w-[20%]">Bài đã hoàn thành</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {COURSE_PROGRESS.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50 transition">
                                        <td className="py-3 pl-2">
                                            <div className="flex items-center gap-2">
                                                <img src={item.thumbnail} className="w-12 h-8 object-cover rounded border border-gray-200" alt="thumb" />
                                                <span className="font-bold text-gray-800 line-clamp-2">{item.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-3 text-center px-4">
                                            <div className="w-full bg-gray-100 h-1.5 rounded-full mb-1">
                                                <div className="bg-blue-500 h-1.5 rounded-full" style={{width: '30%'}}></div>
                                            </div>
                                            <span className="text-[10px] text-gray-500">{item.time}</span>
                                        </td>
                                        <td className="py-3 text-center font-bold text-gray-800">{item.completed}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    </div>
  );
};