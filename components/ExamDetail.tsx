import React, { useState, useEffect } from 'react';
import { 
  Play, Pause, Volume2, Maximize, Settings, RotateCcw, 
  Download, ChevronDown, CheckCircle, Clock, Info,
  FileText, HelpCircle, AlertCircle, ChevronLeft, ChevronRight,
  Menu, X, MessageCircle
} from 'lucide-react';
import { User } from '../types';

interface ExamDetailProps {
  onBack: () => void;
  user: User;
}

type ViewMode = 'overview' | 'taking' | 'review';

// Mock Data for the Exam
const MOCK_QUESTIONS = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1605218427306-0343d613840f?q=80&w=600&auto=format&fit=crop',
    audio: 'mock-audio.mp3',
    options: [
      { id: 'A', text: "(A) He's parking a truck." },
      { id: 'B', text: "(B) He's lifting some furniture." },
      { id: 'C', text: "(C) He's starting an engine." },
      { id: 'D', text: "(D) He's driving a car." }
    ],
    correctAnswer: 'B',
    explanation: "(A) He's parking a truck. (Anh ấy đang đậu một chiếc xe tải.)\n(B) He's lifting some furniture. (Anh ấy đang nâng một số đồ đạc.) -> Đúng vì người đàn ông đang bê cái ghế.\n(C) He's starting an engine. (Anh ấy đang khởi động một động cơ.)"
  },
  // Add more mock questions if needed, replicating q1 for demo
  ...Array.from({ length: 9 }).map((_, i) => ({
      id: i + 2,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop',
      audio: 'mock-audio.mp3',
      options: [
        { id: 'A', text: "(A) The woman is writing on a paper." },
        { id: 'B', text: "(B) They are looking at the screen." },
        { id: 'C', text: "(C) The laptop is closed." },
        { id: 'D', text: "(D) The office is empty." }
      ],
      correctAnswer: 'B',
      explanation: "Sample explanation for question " + (i + 2)
  }))
];

export const ExamDetail: React.FC<ExamDetailProps> = ({ onBack, user }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [isPlaying, setIsPlaying] = useState(false);

  // Timer logic
  useEffect(() => {
    let timer: number;
    if (viewMode === 'taking' && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [viewMode, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleOptionSelect = (qId: number, optionId: string) => {
    if (viewMode !== 'taking') return;
    setUserAnswers(prev => ({ ...prev, [qId]: optionId }));
  };

  const handleSubmit = () => {
    // Determine score logic here if needed
    setViewMode('overview'); // Or go directly to result/review
  };

  // --- Sub-components for different views ---

  const OverviewView = () => (
    <div className="space-y-6">
       <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex flex-col md:flex-row gap-8 items-center">
             
             {/* Score Circle */}
             <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                   <circle cx="96" cy="96" r="88" stroke="#f3f4f6" strokeWidth="12" fill="none" />
                   <circle cx="96" cy="96" r="88" stroke="#22c55e" strokeWidth="12" fill="none" strokeDasharray="552" strokeDashoffset="110" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <p className="text-gray-500 font-medium">Điểm của bạn</p>
                   <span className="text-5xl font-bold text-green-600">8</span>
                   <div className="absolute top-8 right-10 bg-yellow-400 rounded-full p-1 border-2 border-white shadow-sm">
                      <CheckCircle size={16} className="text-white" />
                   </div>
                </div>
                <p className="absolute -bottom-8 text-green-600 font-bold whitespace-nowrap">Chúc mừng bạn đã vượt qua bài thi!</p>
             </div>

             {/* Stats Grid */}
             <div className="flex-1 grid grid-cols-2 gap-4 w-full">
                <div className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm">
                   <p className="text-xs text-gray-500 mb-2">Số câu đúng</p>
                   <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">?</div>
                      <span className="text-xl font-bold">8/10</span>
                   </div>
                </div>
                <div className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm">
                   <p className="text-xs text-gray-500 mb-2">Thời gian làm bài</p>
                   <div className="flex items-center gap-2">
                      <Clock size={20} className="text-orange-500" />
                      <span className="text-xl font-bold">03:14</span>
                   </div>
                </div>
                <div className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm">
                   <p className="text-xs text-gray-500 mb-2">Số lần tạm dừng</p>
                   <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">||</div>
                      <span className="text-xl font-bold">0/Không</span>
                   </div>
                </div>
                <div className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm">
                   <p className="text-xs text-gray-500 mb-2">Số lần làm bài</p>
                   <div className="flex items-center gap-2">
                      <Play size={20} className="text-red-500 fill-current" />
                      <span className="text-xl font-bold">2/10</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Motivation Banner */}
          <div className="mt-12 flex justify-center">
             <div className="bg-orange-500 text-white px-6 py-3 rounded-xl rounded-tl-none relative shadow-lg flex items-center gap-3 max-w-md">
                <div className="absolute -left-2 -top-2 text-4xl">😍</div>
                <p className="font-bold text-sm text-center">Phong độ cao và ổn định – chỉ cần giữ đà tiến lên!</p>
             </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 mt-8">
             <button 
                onClick={() => setViewMode('review')}
                className="px-8 py-2.5 rounded-full border-2 border-[#B71C1C] text-[#B71C1C] font-bold hover:bg-red-50 transition"
             >
                Xem giải chi tiết
             </button>
             <button 
                onClick={() => {
                   setViewMode('taking');
                   setTimeLeft(600);
                   setUserAnswers({});
                   setCurrentQuestionIdx(0);
                }}
                className="px-8 py-2.5 rounded-full bg-[#B71C1C] text-white font-bold hover:bg-[#D32F2F] shadow-lg shadow-red-900/20 transition"
             >
                Làm lại
             </button>
          </div>
       </div>

       {/* History Graph (Mock using SVG) */}
       <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
           <h3 className="text-blue-500 font-bold flex items-center gap-2 mb-6 justify-center">
              <RotateCcw size={20} /> Lịch sử làm bài kiểm tra
           </h3>
           <div className="h-64 w-full relative">
              {/* Y Axis Labels */}
              <div className="absolute left-0 top-0 bottom-8 w-8 flex flex-col justify-between text-xs text-gray-400 text-right pr-2">
                 <span>10</span><span>8</span><span>6</span><span>4</span><span>2</span><span>0</span>
              </div>
              {/* Graph Area */}
              <div className="absolute left-10 right-0 top-2 bottom-8 border-l border-b border-gray-200">
                 {/* Grid Lines */}
                 {[0, 20, 40, 60, 80].map(top => (
                    <div key={top} className="absolute w-full border-t border-gray-100" style={{ top: `${top}%` }}></div>
                 ))}
                 
                 {/* The Line (SVG) */}
                 <svg className="absolute inset-0 w-full h-full overflow-visible">
                    <path d="M50,150 L300,50" stroke="#22c55e" strokeWidth="2" fill="none" />
                    <circle cx="50" cy="150" r="4" fill="#22c55e" />
                    <circle cx="300" cy="50" r="4" fill="#22c55e" />

                    <path d="M50,80 L300,180" stroke="#ef4444" strokeWidth="2" fill="none" />
                    <circle cx="50" cy="80" r="4" fill="#ef4444" />
                    <circle cx="300" cy="180" r="4" fill="#ef4444" />
                 </svg>
              </div>
              {/* X Axis Labels */}
              <div className="absolute left-10 right-0 bottom-0 flex justify-between text-xs text-gray-500 px-8">
                 <span>19:08:02 25/10</span>
                 <span>14:22:47 14/01</span>
              </div>
           </div>
           <div className="flex justify-center gap-6 mt-4 text-xs font-medium">
               <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Số câu trả lời đúng</div>
               <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Số câu trả lời sai</div>
           </div>
       </div>

       {/* Downloads */}
       <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
             <h4 className="font-bold text-gray-900">Tài liệu đi kèm bài thi</h4>
             <a href="#" className="text-blue-600 text-sm hover:underline block mt-1">Audio Thi Online 1 Photos of People.mp3</a>
          </div>
          <button className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
             <Download size={20} />
          </button>
       </div>
    </div>
  );

  const QuestionView = ({ isReview = false }) => {
     const question = MOCK_QUESTIONS[currentQuestionIdx];
     const userAnswer = isReview ? 'B' : userAnswers[question.id]; // Hardcoded correct answer for review mock

     return (
      <div className="space-y-6">
         {/* Top Control Bar (Only for Taking) */}
         {!isReview && (
             <div className="bg-gray-800 text-white p-3 rounded-xl flex justify-between items-center sticky top-20 z-10 shadow-lg">
                <div className="flex items-center gap-2">
                   <div className="bg-gray-700 px-3 py-1 rounded text-sm font-mono">{formatTime(timeLeft)}</div>
                </div>
                <div className="flex items-center gap-2">
                   <button onClick={() => setTimeLeft(600)} className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 text-sm">Reset</button>
                   <button onClick={() => setViewMode('overview')} className="px-4 py-1 bg-[#B71C1C] rounded font-bold hover:bg-[#D32F2F] text-sm">Nộp bài</button>
                </div>
             </div>
         )}
         
         {/* Top Status Bar (Only for Review) */}
         {isReview && (
             <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-gray-100">
                 <div className="flex gap-4 text-sm font-bold">
                    <span className="text-green-600 flex items-center gap-1"><span className="w-2 h-2 bg-green-600 rounded-full"></span> Đúng: 0/10</span>
                    <span className="text-red-600 flex items-center gap-1"><span className="w-2 h-2 bg-red-600 rounded-full"></span> Sai: 10/10</span>
                 </div>
                 <div className="flex gap-2">
                     <button onClick={() => setViewMode('overview')} className="px-4 py-1.5 border border-red-500 text-red-500 rounded-lg text-sm font-bold hover:bg-red-50">Thoát</button>
                 </div>
             </div>
         )}

         {/* Question Card */}
         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 min-h-[500px]">
            {/* Header: Audio & Question Number */}
            <div className="mb-6">
               <div className="flex items-center gap-2 mb-4">
                  <HelpCircle className="text-orange-500" size={24} />
                  <span className="font-bold text-gray-800">Question {currentQuestionIdx + 1}-10</span>
                  {isReview && <span className="ml-auto flex gap-2">
                      <MessageCircle className="text-blue-500 cursor-pointer" size={20} />
                      <FileText className="text-blue-500 cursor-pointer" size={20} />
                  </span>}
               </div>

               {/* Audio Player Mock */}
               <div className="bg-gray-50 rounded-full p-2 flex items-center gap-3 border border-gray-200">
                   <button onClick={() => setIsPlaying(!isPlaying)} className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-red-600">
                      {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                   </button>
                   <span className="text-xs font-mono text-gray-600">00:00 / 03:06</span>
                   <div className="flex-1 h-1 bg-gray-200 rounded-full relative">
                      <div className="absolute left-0 top-0 h-full w-1/4 bg-red-500 rounded-full"></div>
                      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-3 h-3 bg-red-500 rounded-full shadow-sm"></div>
                   </div>
                   <div className="flex items-center gap-2 text-gray-500">
                      <span className="text-xs font-bold">1x</span>
                      <Volume2 size={16} />
                   </div>
               </div>
            </div>

            {/* Content: Instructions & Image */}
            <div className="mb-8">
               <p className="text-sm italic text-gray-800 font-medium mb-4">
                  Direction: Look at each of the following photos and then listen to the recordings. Choose the answer that best describes each photo. You will hear the recordings ONCE only.
               </p>
               <p className="font-bold mb-4 text-gray-800">{currentQuestionIdx + 1}.</p>
               <div className="flex flex-col items-center">
                   <img src={question.image} alt="Question" className="max-h-64 rounded-lg object-contain shadow-sm mb-2" />
                   <div className="flex gap-4 text-gray-400">
                      <button className="hover:text-primary"><Info size={16} /></button>
                      <button className="hover:text-primary"><Maximize size={16} /></button>
                   </div>
               </div>
            </div>

            {/* Answer Options */}
            <div className="space-y-3 max-w-2xl mx-auto">
               {isReview && <div className="bg-red-50 text-red-600 p-2 rounded text-xs font-bold mb-2 flex items-center gap-2"><AlertCircle size={14}/> Bạn chưa trả lời câu hỏi này</div>}
               
               {question.options.map((opt) => {
                  const isSelected = userAnswer === opt.id;
                  const isCorrect = isReview && opt.id === question.correctAnswer;
                  
                  let containerClass = "flex items-center p-3 rounded-lg border transition cursor-pointer ";
                  if (isReview) {
                      if (isCorrect) containerClass += "bg-green-50 border-green-200 text-green-700";
                      else containerClass += "bg-white border-transparent text-gray-500 opacity-60";
                  } else {
                      if (isSelected) containerClass += "bg-blue-50 border-blue-200";
                      else containerClass += "bg-white border-transparent hover:bg-gray-50";
                  }

                  return (
                    <div 
                       key={opt.id} 
                       onClick={() => handleOptionSelect(question.id, opt.id)}
                       className={containerClass}
                    >
                       <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                           isReview 
                             ? (isCorrect ? 'border-green-600 bg-green-600 text-white' : 'border-gray-300')
                             : (isSelected ? 'border-primary bg-primary text-white' : 'border-gray-300')
                       }`}>
                          {isReview && isCorrect ? <CheckCircle size={12} /> : null}
                       </div>
                       <span className="font-medium text-sm">{opt.id}</span>
                       {/* In taking mode, usually Part 1 doesn't show text, but for Review it might. Assuming text is hidden in taking for Part 1 simulation if desired, but user data has text. I'll show (A), (B) only for taking if needed, but keeping simple. */}
                       {/* Actually screenshot 2 shows (A), (B), (C), (D) only. Screenshot 3 shows full text. */}
                       {!isReview && <span className="ml-2 text-sm font-medium">({opt.id})</span>}
                       {isReview && <span className="ml-2 text-sm">{opt.text}</span>}
                    </div>
                  );
               })}
            </div>

            {/* Explanation Box (Review Only) */}
            {isReview && (
               <div className="mt-8 border-t border-gray-100 pt-6">
                  <h4 className="text-blue-600 font-bold mb-2">Lời giải chi tiết:</h4>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
                     {question.explanation}
                  </pre>
               </div>
            )}
         </div>

         {/* Pagination Footer */}
         <div className="flex justify-center gap-2 pb-6 flex-wrap">
             {MOCK_QUESTIONS.map((_, idx) => (
                 <button
                    key={idx}
                    onClick={() => setCurrentQuestionIdx(idx)}
                    className={`w-8 h-8 rounded-full text-xs font-bold border flex items-center justify-center transition ${
                        currentQuestionIdx === idx 
                          ? 'border-blue-500 text-blue-500 bg-blue-50' 
                          : 'border-blue-200 text-blue-400 hover:bg-gray-50'
                    }`}
                 >
                    {idx + 1}
                 </button>
             ))}
         </div>
      </div>
     );
  };

  return (
    <div className="max-w-full mx-auto pb-10">
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Left/Main Column */}
           <div className="lg:col-span-2">
                {/* Header for Exam Page */}
                <div className="mb-4">
                    <h1 className="text-xl font-bold text-gray-900 mb-1">Thi Online: Photos of People (Đề số 01)</h1>
                    <p className="text-xs text-gray-500">(Ghi nhận lần cuối lúc: 14:26 - 14/01/2026)</p>
                </div>

                {viewMode === 'overview' ? <OverviewView /> : <QuestionView isReview={viewMode === 'review'} />}
           </div>

           {/* Right Sidebar (Reused/Simplified) */}
           <div className="space-y-6">
               {/* Sidebar List - similar to LessonDetail but focused */}
               <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                   <div className="p-4 border-b border-gray-100 font-bold text-gray-800">Danh sách bài học</div>
                   <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                       <button onClick={onBack} className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 text-gray-600 text-sm border-b border-gray-100 transition text-left">
                          <Play size={16} className="shrink-0" />
                          Introduction to TOEIC PART 1 and Photos of People (1)
                       </button>
                       <button className="w-full flex items-center gap-3 p-4 bg-red-50 text-primary font-bold text-sm border-l-4 border-primary text-left">
                          <Clock size={16} className="shrink-0" />
                          <div>
                             <div>Thi Online: Photos of People (Đề số 01)</div>
                             <span className="text-[10px] text-red-400 font-normal">Đang xem</span>
                          </div>
                       </button>
                       <button className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 text-gray-600 text-sm border-b border-gray-100 transition text-left">
                          <Clock size={16} className="shrink-0" />
                          Thi Online: Photos of People (Đề số 02)
                       </button>
                       <button className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 text-gray-600 text-sm border-b border-gray-100 transition text-left">
                          <Play size={16} className="shrink-0" />
                          Photos of People and Photos of Objects and Views
                       </button>
                   </div>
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
                            <div className="p-1 bg-yellow-100 rounded text-yellow-600"><Settings size={14} fill="currentColor" /></div>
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
           </div>
       </div>
    </div>
  );
};