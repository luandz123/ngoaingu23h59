import React, { useState, useEffect } from 'react';
import { 
  Play, Pause, Volume2, Maximize, Settings, RotateCcw, 
  Download, ChevronDown, CheckCircle, Clock, Info,
  FileText, HelpCircle, AlertCircle, ChevronLeft, ChevronRight,
  Menu, X, MessageCircle, MoreVertical, List, Check, Send
} from 'lucide-react';
import { User } from '../types';

interface FillInBlankDetailProps {
  onBack: () => void;
  user: User;
}

type ViewMode = 'overview' | 'taking' | 'review';

export const FillInBlankDetail: React.FC<FillInBlankDetailProps> = ({ onBack, user }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const [timeLeft, setTimeLeft] = useState(0); // Count up timer
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Mock User Answers
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});

  // Timer logic for Taking mode
  useEffect(() => {
    let timer: number;
    if (viewMode === 'taking') {
      timer = window.setInterval(() => {
        setTimeLeft((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [viewMode]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleInputChange = (id: string, value: string) => {
    if (viewMode !== 'taking') return;
    setUserAnswers(prev => ({ ...prev, [id]: value }));
  };

  // --- Sub-components ---

  const OverviewView = () => (
    <div className="space-y-6">
       <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex flex-col md:flex-row gap-8 items-center">
             
             {/* Score Circle - Pink Theme */}
             <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                   <circle cx="96" cy="96" r="88" stroke="#f3f4f6" strokeWidth="12" fill="none" />
                   <circle cx="96" cy="96" r="88" stroke="#F43F5E" strokeWidth="12" fill="none" strokeDasharray="552" strokeDashoffset="0" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <p className="text-gray-500 font-medium text-sm">Tiến độ học</p>
                   <span className="text-5xl font-bold text-rose-500">100%</span>
                </div>
             </div>

             {/* Stats Grid */}
             <div className="flex-1 w-full space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-3">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-green-600 font-bold text-xl">60</span>
                            <span className="text-gray-600 text-sm">câu trả lời đúng</span>
                        </div>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full"><div className="bg-green-500 w-full h-1.5 rounded-full"></div></div>
                    </div>
                    <div className="bg-white p-3">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-red-500 font-bold text-xl">21</span>
                            <span className="text-gray-600 text-sm">câu trả lời sai</span>
                        </div>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full"><div className="bg-red-500 w-[35%] h-1.5 rounded-full"></div></div>
                    </div>
                    <div className="bg-white p-3 col-span-1 sm:col-span-2">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-orange-500 font-bold text-xl">116</span>
                            <span className="text-gray-600 text-sm">câu chưa trả lời</span>
                        </div>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full"><div className="bg-orange-500 w-[60%] h-1.5 rounded-full"></div></div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                     <div className="bg-orange-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500 mb-1">Tổng số câu hỏi</p>
                        <div className="flex items-center gap-2">
                            <HelpCircle size={18} className="text-green-600" />
                            <span className="font-bold">20</span>
                        </div>
                     </div>
                     <div className="bg-white border border-gray-100 rounded-lg p-3">
                        <p className="text-xs text-gray-500 mb-1">Mỗi lần luyện tập</p>
                        <div className="font-bold">Tất cả câu <ChevronDown size={14} className="inline"/></div>
                     </div>
                     <div className="bg-rose-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500 mb-1">Số lần làm</p>
                        <div className="flex items-center gap-2">
                            <Play size={18} className="text-rose-500 fill-current" />
                            <span className="font-bold">Không giới hạn</span>
                        </div>
                     </div>
                     <div className="bg-orange-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500 mb-1">Thời gian luyện tập</p>
                        <div className="flex items-center gap-2">
                            <Clock size={18} className="text-orange-500" />
                            <span className="font-bold">Không giới hạn</span>
                        </div>
                     </div>
                </div>

                {/* Dropdown Action */}
                <div className="relative group">
                     <button className="w-full bg-white border border-gray-200 p-3 rounded-lg flex justify-between items-center font-bold text-gray-800">
                         <span>Hiện đáp án</span>
                         <span className="font-normal text-sm text-gray-500">Hiện kết quả ngay <ChevronDown size={16} className="inline ml-1"/></span>
                     </button>
                     {/* Fake dropdown */}
                     <div className="absolute top-full left-0 w-full bg-white shadow-xl rounded-lg mt-1 border border-gray-100 py-1 hidden group-hover:block z-10">
                        <div className="px-4 py-2 hover:bg-blue-50 text-blue-600 font-medium cursor-pointer">Hiện kết quả ngay</div>
                        <div className="px-4 py-2 hover:bg-gray-50 text-gray-600 font-medium cursor-pointer">Hiện kết quả sau</div>
                     </div>
                </div>
             </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 mt-8">
             <button 
                onClick={() => setViewMode('review')}
                className="px-8 py-2.5 rounded-full border border-red-300 text-[#B71C1C] font-bold hover:bg-red-50 transition bg-[#fff5f5]"
             >
                Xem giải chi tiết
             </button>
             <button 
                onClick={() => {
                   setViewMode('taking');
                   setTimeLeft(0);
                   setUserAnswers({});
                }}
                className="px-8 py-2.5 rounded-full bg-[#B71C1C] text-white font-bold hover:bg-[#D32F2F] shadow-lg shadow-red-900/20 transition"
             >
                Làm bài ngay
             </button>
          </div>
       </div>

       {/* History Graph */}
       <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
           <h3 className="text-blue-500 font-bold flex items-center gap-2 mb-6 justify-center text-lg">
              <RotateCcw size={24} /> Lịch sử làm bài kiểm tra
           </h3>
           <div className="h-64 w-full relative mt-4">
              {/* Y Axis Labels */}
              <div className="absolute left-0 top-0 bottom-8 w-8 flex flex-col justify-between text-xs text-gray-400 text-right pr-2">
                 <span>40</span><span>35</span><span>30</span><span>25</span><span>20</span><span>15</span><span>10</span><span>5</span>
              </div>
              {/* Graph Area */}
              <div className="absolute left-10 right-0 top-2 bottom-8 border-l border-b border-gray-200">
                 {/* Grid Lines */}
                 {[0, 14, 28, 42, 56, 70, 84].map(top => (
                    <div key={top} className="absolute w-full border-t border-gray-100" style={{ top: `${top}%` }}></div>
                 ))}
                 
                 {/* Green Line (Correct) */}
                 <svg className="absolute inset-0 w-full h-full overflow-visible">
                    <path d="M150,50 L400,120" stroke="#22c55e" strokeWidth="2" fill="none" />
                    <circle cx="150" cy="50" r="4" fill="#22c55e" />
                    <circle cx="400" cy="120" r="4" fill="#22c55e" />

                    {/* Red Line (Wrong) */}
                    <path d="M150,180 L400,195" stroke="#ef4444" strokeWidth="2" fill="none" />
                    <circle cx="150" cy="180" r="4" fill="#ef4444" />
                    <circle cx="400" cy="195" r="4" fill="#ef4444" />
                 </svg>
              </div>
              {/* X Axis Labels */}
              <div className="absolute left-10 right-0 bottom-0 flex justify-between text-xs text-gray-500 px-20">
                 <span>21:11:03 15/01</span>
                 <span>07:23:30 17/01</span>
              </div>
           </div>
       </div>
    </div>
  );

  const QuestionInput = ({ id, correctVal }: { id: string, correctVal: string }) => {
      const isReview = viewMode === 'review';
      // In review mode, let's pretend the user got it right for the demo (Image 3)
      const value = isReview ? correctVal : (userAnswers[id] || '');
      const isCorrect = isReview; // Mocking correct state

      return (
          <div className="my-2">
              <div className={`relative flex items-center border rounded-lg overflow-hidden bg-white transition-all ${
                  isReview 
                    ? (isCorrect ? 'border-green-500 ring-1 ring-green-500' : 'border-red-500') 
                    : 'border-blue-300 focus-within:ring-1 focus-within:ring-blue-500'
              }`}>
                  <input 
                      type="text" 
                      value={value}
                      onChange={(e) => handleInputChange(id, e.target.value)}
                      readOnly={isReview}
                      placeholder="Nhập câu trả lời của bạn"
                      className={`w-full py-2.5 px-4 outline-none text-sm ${isReview && isCorrect ? 'text-green-600 font-medium' : ''}`}
                  />
                  {isReview ? (
                      <div className="pr-3 text-green-500"><CheckCircle size={18} fill="currentColor" className="text-white bg-green-500 rounded-full" /></div>
                  ) : (
                    <div className="pr-3 text-blue-500"><Send size={16} className="transform rotate-45" /></div>
                  )}
              </div>
              {/* Review Correct Answer Display (if wrong) would go here */}
          </div>
      )
  }

  const ExerciseView = ({ isReview = false }) => {
     return (
      <div className="space-y-6">
         {/* Top Header */}
         <div className="flex justify-between items-center mb-2">
             <h2 className="text-xl font-bold text-[#B71C1C]">Câu 1-8:</h2>
             {viewMode === 'taking' && (
                 <div className="bg-white border border-gray-300 rounded px-4 py-1.5 text-sm font-medium flex items-center gap-2 cursor-pointer hover:bg-gray-50">
                    Hiển thị đọc <ChevronDown size={14} />
                 </div>
             )}
             {isReview && (
                 <div className="flex gap-2">
                    <button className="p-2 bg-blue-50 text-blue-500 rounded hover:bg-blue-100"><MessageCircle size={18} /></button>
                    <button className="p-2 bg-blue-50 text-blue-500 rounded hover:bg-blue-100"><FileText size={18} /></button>
                 </div>
             )}
         </div>

         {/* Audio Player */}
         <div className="bg-gray-50 rounded-full p-2 flex items-center gap-3 border border-gray-200 mb-8 max-w-2xl mx-auto shadow-sm">
             <button onClick={() => setIsPlaying(!isPlaying)} className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-700 hover:text-primary transition">
                {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
             </button>
             <span className="text-xs font-mono text-gray-600">0:00 / 0:37</span>
             <div className="flex-1 h-1.5 bg-gray-300 rounded-full relative cursor-pointer group">
                <div className="absolute left-0 top-0 h-full w-1/3 bg-gray-600 rounded-full"></div>
                <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-gray-600 rounded-full shadow-sm scale-0 group-hover:scale-100 transition"></div>
             </div>
             <button className="text-gray-500 hover:text-gray-900"><Volume2 size={18} /></button>
             <button className="text-gray-500 hover:text-gray-900"><MoreVertical size={18} /></button>
         </div>
        
         {/* Questions Area */}
         <div className="space-y-8 pb-10">
            {/* Explanation Section (Review Only) */}
            {isReview && (
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mb-6">
                    <h3 className="font-bold text-gray-900 mb-2">Giải thích:</h3>
                    <h4 className="font-bold text-gray-800 text-sm mb-1">Transcript:</h4>
                    <div className="text-sm text-gray-700 space-y-1">
                        <p>(A) Runners are lined up for the start of a race.</p>
                        <p>(B) Some people are cheering for a sports team.</p>
                        <p>(C) An athletic field is located near some trees.</p>
                        <p>(D) Lawn mowers are being used to cut the grass.</p>
                    </div>
                    <div className="mt-4 text-sm space-y-1">
                         <p>A.Các đấu thủ đang xếp hàng để bắt đầu 1 cuộc đua.</p>
                         <p>B. 1 vài người đang cổ vũ 1 đội nhóm thể thao.</p>
                         <p>C. Sân điền kinh thì nằm gần 1 vài cái cây.</p>
                         <p>D.Những cái máy cắt cỏ đang được dùng để cắt cỏ.</p>
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                        <div className="relative">
                            <button className="bg-blue-50 text-blue-500 p-2 rounded-full"><MessageCircle size={18}/></button>
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">1</span>
                        </div>
                        <button className="bg-blue-50 text-blue-500 p-2 rounded-full"><FileText size={18}/></button>
                    </div>
                </div>
            )}

            {/* Q1 */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="font-bold text-gray-900 mb-4 text-lg">
                    1. <span className="font-normal ml-1">A. A woman is _______(1)_______ing a __________.</span>
                </div>
                <div className="max-w-md ml-8">
                     <QuestionInput id="q1_1" correctVal="runner" />
                </div>
                {isReview && <div className="ml-8 mt-2 flex items-center gap-2 text-green-600 font-bold text-sm"><CheckCircle size={16} fill="currentColor" className="text-white bg-green-600 rounded-full"/> runner</div>}
            </div>

            {/* Q2 */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                 <div className="font-bold text-gray-900 mb-4 text-lg">
                    2. <span className="font-normal ml-1">A. A woman is ___________ing a _____(2)_____.</span>
                </div>
                 <div className="max-w-md ml-8">
                     <QuestionInput id="q2_1" correctVal="document" />
                </div>
            </div>

             {/* Q3 */}
             <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                 <div className="font-bold text-gray-900 mb-4 text-lg">
                    3. <span className="font-normal ml-1">B. A woman is _____(3)_____ing a __________.</span>
                </div>
                 <div className="max-w-md ml-8">
                     <QuestionInput id="q3_1" correctVal="typing" />
                </div>
            </div>
         </div>
      </div>
     );
  };

  const QuestionPalette = () => {
      const totalQuestions = 126; // Based on image 2 "0/197 Câu" but list goes to 126+
      const questions = Array.from({ length: totalQuestions }, (_, i) => i + 1);
      
      return (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
             <div className="font-bold text-gray-900 mb-2 border-b border-gray-100 pb-2">Bảng câu hỏi</div>
             
             <div className="flex gap-4 text-xs font-medium mb-4">
                 <div className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-sm"></span> {viewMode === 'review' ? '23/32 Câu đúng' : '0/197 Câu đúng'}</div>
                 <div className="flex items-center gap-1"><span className="w-2 h-2 bg-rose-500 rounded-sm"></span> {viewMode === 'review' ? '9/32 Câu sai' : '197/197 Câu sai'}</div>
             </div>

             <div className="grid grid-cols-5 gap-2 max-h-[400px] overflow-y-auto custom-scrollbar pr-1">
                 {questions.map(num => {
                     // Mock status for review
                     const isCorrect = viewMode === 'review' && [1,2,3,4,6,7,9,11,13,14,16,18,20,21].includes(num);
                     const isWrong = viewMode === 'review' && [5,8,10,12,15,17,19].includes(num);
                     
                     let bgClass = "bg-white text-gray-600 border border-gray-200";
                     if (isCorrect) bgClass = "bg-green-500 text-white border-green-500";
                     if (isWrong) bgClass = "bg-rose-500 text-white border-rose-500";
                     if (viewMode === 'taking' && num === 1) bgClass = "bg-blue-500 text-white border-blue-500"; // Active

                     return (
                         <button 
                            key={num} 
                            className={`h-8 w-full rounded text-xs font-bold flex items-center justify-center transition hover:opacity-80 ${bgClass}`}
                         >
                             {num}
                         </button>
                     )
                 })}
             </div>

             {viewMode === 'taking' ? (
                <button 
                    onClick={() => setViewMode('review')}
                    className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 rounded-lg text-sm transition"
                >
                    Nộp bài
                </button>
             ) : viewMode === 'review' && (
                <button 
                    onClick={() => setViewMode('overview')}
                    className="w-full mt-4 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold py-2 rounded-lg text-sm transition"
                >
                    Thoát
                </button>
             )}
          </div>
      )
  }

  return (
    <div className="max-w-full mx-auto pb-10">
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Left/Main Column */}
           <div className="lg:col-span-2">
                {/* Header for Page */}
                <div className="mb-2">
                    <nav className="text-xs text-gray-500 mb-2 flex items-center gap-1 flex-wrap">
                        <span>Trang chủ</span> <ChevronRight size={12}/>
                        <span>Danh mục khoá học</span> <ChevronRight size={12}/>
                        <span>Bổ trợ kĩ năng Nghe - Luyện Nghe điền từ TOEIC</span> <ChevronRight size={12}/>
                        <span className="text-[#B71C1C] font-bold">Luyện nghe điền từ Part 1 (1)</span>
                    </nav>
                    <h1 className="text-xl font-bold text-gray-900 mb-1">Luyện nghe điền từ Part 1 (1)</h1>
                </div>

                {viewMode === 'overview' ? <OverviewView /> : <ExerciseView isReview={viewMode === 'review'} />}
           </div>

           {/* Right Sidebar */}
           <div className="space-y-6">
               {viewMode === 'overview' ? (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-4 border-b border-gray-100 font-bold text-gray-800">Danh sách bài học</div>
                        <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
                            {[1, 2, 3].map(i => (
                                <button key={`p1-${i}`} className={`w-full flex items-center gap-3 p-4 text-sm border-b border-gray-100 transition text-left ${i === 1 ? 'bg-red-50 text-primary font-bold border-l-4 border-primary' : 'hover:bg-gray-50 text-gray-600'}`}>
                                    <List size={16} className="shrink-0" />
                                    Luyện nghe điền từ Part 1 ({i})
                                </button>
                            ))}
                            {[1, 2, 3].map(i => (
                                <button key={`p2-${i}`} className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 text-gray-600 text-sm border-b border-gray-100 transition text-left">
                                    <List size={16} className="shrink-0" />
                                    Luyện nghe điền từ Part 2 ({i})
                                </button>
                            ))}
                             {[1, 2, 3].map(i => (
                                <button key={`p3-${i}`} className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 text-gray-600 text-sm border-b border-gray-100 transition text-left">
                                    <List size={16} className="shrink-0" />
                                    Luyện nghe điền từ Part 3 ({i})
                                </button>
                            ))}
                        </div>
                    </div>
               ) : (
                   <QuestionPalette />
               )}

               {viewMode === 'overview' && (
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
                            <div className="p-1 bg-yellow-100 rounded text-yellow-600"><Settings size={14} fill="currentColor" /></div>
                            <span className="text-gray-600">Điểm kinh nghiệm:</span>
                            <span className="font-bold text-gray-900">50</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="p-1 bg-orange-100 rounded text-orange-600"><Clock size={14} /></div>
                            <span className="text-gray-600">Bài học gần đây:</span>
                            <span className="font-bold text-red-600">Luyện nghe điền từ Part 1 (1)</span>
                        </div>
                    </div>
                </div>
               )}

               {/* Utilities */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-bold text-[#B71C1C] mb-4 text-base">Tiện ích</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                            <List className="text-gray-500" size={20} />
                            <span className="text-gray-600 flex-1 text-sm">Tài liệu:</span>
                            <span className="font-bold text-[#B71C1C]">8</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FileText className="text-gray-500" size={20} />
                            <span className="text-gray-600 flex-1 text-sm">Ghi chú:</span>
                            <span className="font-bold text-[#B71C1C]">0</span>
                        </div>
                    </div>
                </div>
           </div>
       </div>
    </div>
  );
};