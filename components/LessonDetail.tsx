import React, { useState } from 'react';
import { 
  Play, Pause, Volume2, Maximize, Settings, RotateCcw, 
  Download, MessageCircle, Send, Image as ImageIcon, Smile,
  MoreHorizontal, ChevronDown, CheckCircle, Clock, Info,
  FileText
} from 'lucide-react';
import { User } from '../types';

interface LessonDetailProps {
  onBack: () => void;
  user: User;
  onExamSelect?: (examId: string) => void;
}

export const LessonDetail: React.FC<LessonDetailProps> = ({ onBack, user, onExamSelect }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [commentText, setCommentText] = useState('');

  return (
    <div className="max-w-full mx-auto pb-10">
      
      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Video & Materials */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Header Title */}
          <div className="bg-white rounded-t-2xl p-4 border-b border-gray-100 flex justify-between items-start">
             <div>
                <h1 className="text-xl font-bold text-gray-900 mb-1">Introduction to TOEIC PART 1 and Photos of People (1)</h1>
             </div>
             <div className="flex items-center gap-2 text-sm text-red-600 font-medium">
                <Info size={16} className="text-yellow-500" />
                <span>Còn: 9/10 lượt xem</span>
             </div>
          </div>

          {/* Video Player Container */}
          <div className="bg-black rounded-b-2xl overflow-hidden shadow-lg relative group aspect-video">
             {/* Main Play Button Overlay */}
             {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/40">
                   <button 
                      onClick={() => setIsPlaying(true)}
                      className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition hover:scale-110"
                   >
                      <Play size={32} fill="currentColor" className="ml-1" />
                   </button>
                </div>
             )}

             {/* Video Controls (Mock) */}
             <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 text-white z-20">
                <div className="w-full bg-gray-600 h-1 rounded-full mb-4 cursor-pointer relative group/timeline">
                   <div className="absolute top-0 left-0 h-full bg-red-600 w-1/3 rounded-full relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-red-600 rounded-full scale-0 group-hover/timeline:scale-100 transition-transform"></div>
                   </div>
                </div>
                
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <button onClick={() => setIsPlaying(!isPlaying)}>
                         {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                      </button>
                      <button><RotateCcw size={20} /></button>
                      <button className="flex items-center gap-1 group/vol">
                         <Volume2 size={20} />
                         <div className="w-0 overflow-hidden group-hover/vol:w-20 transition-all">
                            <div className="w-16 h-1 bg-white/50 rounded-full ml-2">
                               <div className="w-3/4 h-full bg-white rounded-full"></div>
                            </div>
                         </div>
                      </button>
                      <span className="text-xs font-mono">00:00 / 46:03</span>
                   </div>
                   
                   <div className="flex items-center gap-4">
                      <button className="text-xs font-bold px-2 py-1 bg-white/20 rounded hover:bg-white/30">1x</button>
                      <button><Settings size={20} /></button>
                      <button><Maximize size={20} /></button>
                   </div>
                </div>
             </div>
          </div>
            
          {/* Materials Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
             <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                   <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600">
                      <FileText size={18} />
                   </div>
                   Tài liệu đi kèm buổi học:
                </h3>
                <span className="text-xs font-bold text-gray-500 uppercase">Tải về</span>
             </div>
             
             <div className="space-y-3">
                {[
                   '[Cô Vũ Mai Phương ] 150 Từ vựng cơ bản PART 1.pdf',
                   '[Audio] Introduction to TOEIC PART 1 and Photos of People (1)',
                   '[Cô Vũ Mai Phương ] Introduction to TOEIC PART 1.pdf'
                ].map((file, idx) => (
                   <div key={idx} className="flex justify-between items-center group cursor-pointer hover:bg-blue-50 p-2 rounded-lg transition">
                      <span className="text-blue-600 text-sm hover:underline font-medium">{file}</span>
                      <button className="text-blue-500 hover:text-blue-700 p-1 bg-blue-100 rounded-full opacity-0 group-hover:opacity-100 transition">
                         <Download size={16} />
                      </button>
                   </div>
                ))}
             </div>
          </div>

          {/* Support Button (Floating style in context) */}
          <div className="fixed bottom-6 left-6 z-40">
             <button className="bg-white hover:bg-gray-50 text-gray-800 px-4 py-2 rounded-full shadow-lg border border-gray-200 flex items-center gap-2 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Hỗ trợ
             </button>
          </div>
        </div>

        {/* Right Column: Sidebar (Chat & List) */}
        <div className="space-y-6">
           
           {/* Discussion Section */}
           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-[600px]">
              {/* Toolbar */}
              <div className="p-3 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
                 <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="font-bold">Chế độ xem:</span>
                    <Maximize size={16} className="cursor-pointer hover:text-primary" />
                    <Settings size={16} className="cursor-pointer hover:text-primary" />
                 </div>
                 <h3 className="font-bold text-lg text-gray-800">Thảo luận</h3>
                 <RotateCcw size={16} className="text-red-500 cursor-pointer hover:rotate-180 transition" />
              </div>

              {/* Input Area */}
              <div className="p-4 border-b border-gray-100">
                 <div className="flex gap-3">
                    <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full border border-gray-200" />
                    <div className="flex-1 relative">
                       <input 
                          type="text" 
                          placeholder="Viết bình luận..."
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-4 pr-10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-sm"
                       />
                       <div className="absolute right-2 top-1.5 flex items-center gap-1 text-gray-400">
                          <ImageIcon size={18} className="cursor-pointer hover:text-gray-600" />
                          <Smile size={18} className="cursor-pointer hover:text-gray-600" />
                          <button className="text-primary hover:text-red-700 ml-1">
                             <Send size={18} />
                          </button>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Comment List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
                 {/* Comment 1 */}
                 <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
                       <UserIcon size={16} />
                    </div>
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-sm text-gray-900">Đào Ngọc Minh Trang</span>
                       </div>
                       <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded-lg rounded-tl-none">
                          ở bài này em đã được tính là 4 lượt xem, trong khi mới kích hoạt đã xem lượt nào đâu mà mất 4 lượt xem
                       </p>
                       <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                          <button className="hover:text-primary flex items-center gap-1">Like</button>
                          <span>20:57 - 23/01/2026</span>
                       </div>
                    </div>
                 </div>

                 {/* Comment 2 - Nested */}
                 <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
                       <UserIcon size={16} />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-sm text-gray-900">Trợ lý Kỹ thuật TACMP</span>
                          <span className="bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5 rounded font-bold">QTV</span>
                       </div>
                       <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded-lg rounded-tl-none">
                          Team đã ghi nhận trường hợp khóa học của em, team đang check lại em nhé, team sẽ phản hồi lại em sớm nha.
                       </p>
                       <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                          <button className="hover:text-primary flex items-center gap-1 text-primary font-medium">1 Like</button>
                          <span>21:11 - 23/01/2026</span>
                       </div>
                    </div>
                 </div>
                 
                 {/* Comment 3 */}
                 <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
                       <UserIcon size={16} />
                    </div>
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-sm text-gray-900">Đào Ngọc Minh Trang</span>
                       </div>
                       <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded-lg rounded-tl-none">
                          trung tâm hỗ trợ giải quyết trong ngày mai dùm em nha.
                       </p>
                       <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                          <button className="hover:text-primary flex items-center gap-1">Like</button>
                          <span>21:12 - 23/01/2026</span>
                       </div>
                    </div>
                 </div>

                 <div className="text-center pt-2">
                    <button className="text-xs text-gray-500 hover:text-gray-800 font-medium flex items-center justify-center w-full gap-1">
                       Xem thêm <ChevronDown size={12} />
                    </button>
                 </div>
              </div>
           </div>

           {/* Lesson List (Below Sidebar) */}
           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
               <button className="w-full flex items-center gap-3 p-4 bg-red-50 text-primary font-bold text-sm border-l-4 border-primary">
                  <Play size={16} fill="currentColor" />
                  Introduction to TOEIC PART 1 and Photos of People (1)
               </button>
               <button 
                  onClick={() => onExamSelect?.('exam-1')}
                  className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 text-gray-600 text-sm border-b border-gray-100 transition"
               >
                  <Clock size={16} />
                  Thi Online: Photos of People (Đề số 01)
               </button>
               <button 
                  onClick={() => onExamSelect?.('exam-2')}
                  className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 text-gray-600 text-sm border-b border-gray-100 transition"
               >
                  <Clock size={16} />
                  Thi Online: Photos of People (Đề số 02)
               </button>
           </div>
        </div>
      </div>
    </div>
  );
};

// Helper Icon
const UserIcon = ({ size }: { size: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);