import React, { useState, useEffect } from 'react';
import { 
  Play, Pause, Volume2, Maximize, Settings, RotateCcw, 
  ChevronRight, ChevronLeft, Mic, Check, X,
  Info, List, Clock, Trophy, ArrowRight,
  Smile, Frown, CheckCircle, RefreshCcw,
  FileText
} from 'lucide-react';
import { User } from '../types';

interface VocabularyDetailProps {
  onBack: () => void;
  user: User;
}

type ViewMode = 'overview' | 'flashcard' | 'pronunciation' | 'quiz';

// Mock Data
const MOCK_WORDS = [
  { id: 1, word: 'overlook', type: '(v)', ipa: '/ˌəʊvəˈlʊk/', meaning: 'Bỏ qua, lờ đi', example: 'He seems to have overlooked one important fact.' },
  { id: 2, word: 'fill', type: '(v)', ipa: '/fɪl/', meaning: 'Làm đầy, lấp đầy', example: 'Please fill this glass with water.' },
  { id: 3, word: 'arrange', type: '(v)', ipa: '/əˈreɪndʒ/', meaning: 'Sắp xếp', example: 'They arranged to have dinner the following month.' },
  { id: 4, word: 'runner', type: '(n)', ipa: '/ˈrʌnə(r)/', meaning: 'Người chạy bộ', example: 'She is a fast runner.' },
];

export const VocabularyDetail: React.FC<VocabularyDetailProps> = ({ onBack, user }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Game Stats
  const [timer, setTimer] = useState(0);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });

  // Timer Effect
  useEffect(() => {
    let interval: number;
    if (viewMode !== 'overview') {
      interval = window.setInterval(() => setTimer(t => t + 1), 1000);
    } else {
      setTimer(0);
      setScore({ correct: 0, wrong: 0 });
    }
    return () => clearInterval(interval);
  }, [viewMode]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentWordIdx((prev) => (prev + 1) % MOCK_WORDS.length);
  };

  // --- Sub-components ---

  const OverviewView = () => (
    <div className="space-y-6">
       {/* Main Stats Card */}
       <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex flex-col md:flex-row gap-8 items-start">
             
             {/* Progress Circle */}
             <div className="flex flex-col items-center justify-center p-4">
                <div className="relative w-40 h-40 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="80" cy="80" r="70" stroke="#f3f4f6" strokeWidth="10" fill="none" />
                        <circle cx="80" cy="80" r="70" stroke="#F43F5E" strokeWidth="10" fill="none" strokeDasharray="440" strokeDashoffset="136" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <p className="text-gray-400 font-medium text-xs">Tiến độ học</p>
                        <span className="text-4xl font-bold text-rose-500">69%</span>
                    </div>
                </div>
                <div className="mt-4 space-y-1 text-sm">
                    <div className="flex items-center gap-2 font-bold text-green-600"><span className="w-2 h-2 rounded-full bg-green-500"></span> 7 Level 1</div>
                    <div className="flex items-center gap-2 font-bold text-green-600"><span className="w-2 h-2 rounded-full bg-green-500"></span> 31 Đã thuộc</div>
                    <div className="flex items-center gap-2 font-bold text-red-500"><span className="w-2 h-2 rounded-full bg-red-500"></span> 11 Chưa thuộc</div>
                    <div className="flex items-center gap-2 font-bold text-red-500"><span className="w-2 h-2 rounded-full bg-red-500"></span> 0 Chưa học</div>
                </div>
             </div>

             {/* Controls Grid */}
             <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-gray-100 rounded-xl p-4">
                    <label className="text-xs text-gray-500 font-medium block mb-2">Tổng số từ</label>
                    <div className="font-bold text-lg">49 Từ</div>
                </div>
                <div className="bg-white border border-gray-100 rounded-xl p-4">
                    <label className="text-xs text-gray-500 font-medium block mb-2">Chọn luyện tập</label>
                     <div className="font-bold flex justify-between items-center cursor-pointer">49 Từ <ChevronRight size={16} className="rotate-90"/></div>
                </div>
                <div className="bg-white border border-gray-100 rounded-xl p-4">
                    <label className="text-xs text-gray-500 font-medium block mb-2">Ưu tiên từ</label>
                    <div className="font-bold flex justify-between items-center cursor-pointer">Mặc định <ChevronRight size={16} className="rotate-90"/></div>
                </div>
                <div className="bg-white border border-gray-100 rounded-xl p-4">
                    <label className="text-xs text-gray-500 font-medium block mb-2">Tự động đọc Audio</label>
                    <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full border border-gray-200 bg-gray-200">
                        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform"></div>
                    </div>
                </div>
                
                {/* Level Selector */}
                <div className="bg-white border border-gray-100 rounded-xl p-4 relative group cursor-pointer z-10">
                    <label className="text-xs text-gray-500 font-medium block mb-2 flex justify-between">Chế độ học <Info size={14}/></label>
                    <div className="font-bold flex justify-between items-center">Level 1 <ChevronRight size={16} className="rotate-90"/></div>
                    
                    <div className="absolute top-full left-0 w-full bg-white shadow-xl rounded-xl mt-2 border border-gray-100 overflow-hidden hidden group-hover:block">
                        {['Level 1', 'Level 2', 'Level 3', 'Trung cấp', 'Cao cấp'].map(l => (
                            <div key={l} className="px-4 py-3 hover:bg-gray-50 text-sm font-medium border-b border-gray-50 last:border-0">{l}</div>
                        ))}
                    </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-xl p-4">
                    <label className="text-xs text-gray-500 font-medium block mb-2">Chọn game để chơi</label>
                    <div className="font-bold flex justify-between items-center cursor-pointer">Tất cả <ChevronRight size={16} className="rotate-90"/></div>
                </div>
             </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
             <button 
                onClick={() => setViewMode('flashcard')}
                className="px-8 py-3 rounded-full border border-[#B71C1C] text-[#B71C1C] font-bold hover:bg-red-50 transition min-w-[160px]"
             >
                Học từ
             </button>
             <button 
                onClick={() => setViewMode('pronunciation')}
                className="px-8 py-3 rounded-full border border-[#B71C1C] text-[#B71C1C] font-bold hover:bg-red-50 transition min-w-[160px]"
             >
                Luyện phát âm
             </button>
             <button 
                onClick={() => setViewMode('quiz')}
                className="px-8 py-3 rounded-full bg-[#B71C1C] text-white font-bold hover:bg-[#D32F2F] shadow-lg shadow-red-900/20 transition min-w-[160px]"
             >
                Game
             </button>
          </div>
       </div>

       {/* Discussion Section (Simplified) */}
       <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-4">Thảo luận</h3>
          <div className="flex gap-4 mb-6">
              <img src={user.avatar} className="w-10 h-10 rounded-full" />
              <input type="text" placeholder="Viết bình luận..." className="flex-1 bg-gray-50 rounded-xl px-4 outline-none border border-transparent focus:border-gray-200" />
          </div>
          {/* Mock Comment */}
          <div className="flex gap-3">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">T</div>
              <div>
                  <div className="bg-gray-50 p-3 rounded-2xl rounded-tl-none">
                      <p className="font-bold text-sm text-gray-900 mb-1">Trần vũ phương anh</p>
                      <p className="text-sm text-gray-700">từ feel và fill đều đọc là /fɪl/ vậy làm sao để máy phân biệt đc là đang đọc từ nào vì mỗi lần con đọc fill nó đều ghi thành feel nên ko thể làm bài</p>
                  </div>
                  <div className="flex gap-4 mt-1 text-xs text-gray-500 ml-2">
                      <span>Thích (4)</span>
                      <span>Phản hồi</span>
                      <span>11:43 15/01/2026</span>
                  </div>
              </div>
          </div>
       </div>
    </div>
  );

  // Common Game Layout Wrapper
  const GameLayout: React.FC<{ 
      theme: 'space' | 'nature' | 'ocean';
      children: React.ReactNode; 
  }> = ({ 
      theme, 
      children 
  }) => {
      // Theme configs
      const bgImages = {
          space: 'url("https://img.freepik.com/free-vector/space-background-with-landscape_1057-4180.jpg?w=1380")',
          nature: 'url("https://img.freepik.com/free-vector/nature-scene-with-river-hills-forest-mountain-landscape-flat-cartoon-style-illustration_1150-37326.jpg?w=1380")',
          ocean: 'url("https://img.freepik.com/free-vector/underwater-background-for-video-conferencing_23-2148602888.jpg?w=1380")'
      };

      return (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: bgImages[theme] }}
          >
              <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]"></div>
              
              {/* Header Bar */}
              <div className="absolute top-0 w-full p-4 flex justify-between items-start z-10">
                  <div className="bg-white/90 backdrop-blur rounded-full px-4 py-1 text-sm font-bold shadow-lg border border-orange-200">
                     {viewMode === 'quiz' ? `0/49` : (viewMode === 'pronunciation' ? `Đúng: ${score.correct}/49` : `${currentWordIdx + 1}/49`)}
                  </div>
                  <div className="flex gap-4">
                     <button className="bg-yellow-100 p-2 rounded-full border-2 border-yellow-400 shadow-lg hover:scale-105 transition">
                        <Settings className="text-yellow-700" size={24} />
                     </button>
                     <button 
                        onClick={() => setViewMode('overview')}
                        className="bg-red-100 p-2 rounded-full border-2 border-red-400 shadow-lg hover:scale-105 transition"
                     >
                        <X className="text-red-700" size={24} />
                     </button>
                  </div>
              </div>

              {/* Game Content */}
              <div className="relative z-10 w-full max-w-4xl px-4">
                  {children}
              </div>

              {/* Footer Bar (Monkey & Timer) */}
              <div className="absolute top-20 right-4 z-10 flex flex-col items-end gap-2">
                 <div className="bg-[#8D6E63] text-white font-mono font-bold text-2xl px-6 py-2 rounded-xl border-b-4 border-[#5D4037] shadow-xl flex items-center gap-2">
                    {formatTime(timer)}
                 </div>
              </div>
          </div>
      );
  };

  const FlashcardMode = () => {
     const word = MOCK_WORDS[currentWordIdx];
     return (
         <GameLayout theme="space">
             <div className="flex flex-col md:flex-row items-center gap-8 justify-center h-full">
                 {/* Card Area */}
                 <div className="perspective-1000 w-full max-w-md h-[400px] cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                     <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                         {/* Front */}
                         <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl flex flex-col items-center justify-center p-8 backface-hidden border-4 border-white">
                             <button className="absolute top-4 left-4 text-orange-500 bg-orange-50 p-2 rounded-full hover:bg-orange-100">
                                <Volume2 size={24} />
                             </button>
                             <h2 className="text-4xl font-bold text-gray-800 mb-2">{word.word}</h2>
                             <p className="text-gray-500 text-lg italic mb-2">{word.type}</p>
                             <p className="text-gray-400 font-mono">{word.ipa}</p>
                             
                             <div className="absolute bottom-8 text-blue-500 font-bold animate-bounce text-sm">
                                Bấm để xem giải thích và ví dụ
                             </div>
                         </div>
                         
                         {/* Back */}
                         <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl flex flex-col items-center justify-center p-8 backface-hidden rotate-y-180 border-4 border-blue-200">
                             <h3 className="text-2xl font-bold text-blue-600 mb-4">{word.meaning}</h3>
                             <div className="bg-blue-50 p-4 rounded-xl w-full text-center">
                                 <p className="text-gray-700 italic">"{word.example}"</p>
                             </div>
                         </div>
                     </div>
                 </div>

                 {/* Controls */}
                 <div className="flex flex-col gap-4 w-64">
                     <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl border border-white/30 text-white text-center">
                         <p className="font-bold text-lg mb-1 shadow-black drop-shadow-md">Đã nhớ: {score.correct}/{MOCK_WORDS.length} từ</p>
                         <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden">
                             <div className="bg-green-400 h-full" style={{ width: '30%' }}></div>
                         </div>
                     </div>
                     <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl border border-white/30 text-white text-center">
                         <p className="font-bold text-lg mb-1 shadow-black drop-shadow-md">Chưa nhớ: {score.wrong}/{MOCK_WORDS.length} từ</p>
                          <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden">
                             <div className="bg-red-400 h-full" style={{ width: '10%' }}></div>
                         </div>
                     </div>

                     <button 
                        onClick={handleNext}
                        className="bg-[#E65100] hover:bg-[#EF6C00] text-white font-bold text-xl py-3 px-6 rounded-2xl border-b-4 border-[#BF360C] shadow-lg transform active:translate-y-1 active:border-b-0 transition-all mt-4"
                     >
                        Tiếp tục
                     </button>
                 </div>
             </div>
         </GameLayout>
     )
  }

  const PronunciationMode = () => {
      const word = MOCK_WORDS[currentWordIdx];
      return (
        <GameLayout theme="nature">
            <div className="flex flex-col items-center justify-center gap-6 max-w-2xl mx-auto">
                {/* Word Card */}
                <div className="bg-white rounded-3xl p-8 w-full shadow-2xl border-4 border-[#8D6E63] relative min-h-[300px] flex flex-col items-center justify-center">
                    <div className="flex justify-between w-full absolute top-6 px-6">
                        <button className="bg-[#8D6E63] text-white p-2 rounded-full border-b-4 border-[#5D4037]"><Volume2 size={24}/></button>
                        <button className="bg-[#8D6E63] text-white p-2 rounded-full border-b-4 border-[#5D4037]"><List size={24}/></button>
                    </div>
                    
                    <h2 className="text-5xl font-bold text-gray-800 mb-6">{word.word}</h2>
                    
                    <div className="w-full bg-[#FFF3E0] rounded-xl border-2 border-[#FFCC80] p-3 text-center text-[#E65100] font-bold text-lg mb-8 shadow-inner">
                        Bản ghi của bạn
                    </div>

                    <button className="bg-white border-4 border-orange-100 rounded-full p-4 shadow-lg hover:bg-orange-50 group transition">
                        <div className="bg-gradient-to-br from-orange-400 to-red-500 text-white p-4 rounded-full shadow-md group-hover:scale-110 transition-transform">
                            <Mic size={32} />
                        </div>
                    </button>
                    <p className="text-gray-400 text-sm mt-4 font-medium">Nhấn nút để bắt đầu thu âm. Bạn có 5 giây để nói!</p>
                </div>

                {/* Score Board */}
                <div className="grid grid-cols-1 gap-4 w-full max-w-md">
                     <div className="bg-[#4CAF50] text-white font-bold text-xl py-2 px-6 rounded-2xl border-b-4 border-[#2E7D32] shadow-lg text-center flex justify-between items-center">
                        <span>Đúng: {score.correct}/49 từ</span>
                        <Smile size={24} />
                     </div>
                     <div className="bg-[#2196F3] text-white font-bold text-xl py-2 px-6 rounded-2xl border-b-4 border-[#1565C0] shadow-lg text-center flex justify-between items-center">
                        <span>Sai: {score.wrong}/49 từ</span>
                        <Frown size={24} />
                     </div>
                </div>
                 <button 
                    onClick={handleNext}
                    className="bg-[#E65100] hover:bg-[#EF6C00] text-white font-bold text-xl py-3 px-12 rounded-2xl border-b-4 border-[#BF360C] shadow-lg transform active:translate-y-1 active:border-b-0 transition-all"
                 >
                    Kết thúc
                 </button>
            </div>
        </GameLayout>
      )
  }

  const QuizMode = () => {
      const word = MOCK_WORDS[currentWordIdx];
      return (
        <GameLayout theme="ocean">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-5xl">
                
                {/* Question Card */}
                <div className="bg-white rounded-3xl shadow-2xl border-4 border-[#FFB74D] w-full max-w-md min-h-[450px] flex flex-col relative overflow-hidden">
                     {/* Progress Bar inside Card */}
                     <div className="bg-[#FFF3E0] p-4 flex items-center gap-3">
                         <div className="bg-[#8D6E63] text-white text-xs font-bold px-3 py-1 rounded-full border-b-2 border-[#5D4037]">
                            0/49
                         </div>
                         <div className="flex-1 bg-gray-200 h-3 rounded-full overflow-hidden border border-gray-300">
                             <div className="bg-[#FFB74D] h-full w-[10%]"></div>
                         </div>
                         <button className="bg-[#8D6E63] text-white p-1.5 rounded-lg border-b-2 border-[#5D4037]"><List size={16}/></button>
                     </div>

                     <div className="flex-1 flex flex-col items-center justify-center p-8">
                         <h2 className="text-4xl font-bold text-gray-800 mb-8">{word.word}</h2>
                         
                         <div className="w-full space-y-3">
                             {['gói ghém', 'sao chép', 'sắp xếp', 'cắt, tỉa'].map((opt, i) => (
                                 <button key={i} className="w-full text-left p-4 rounded-xl border-2 border-orange-100 hover:border-orange-300 hover:bg-orange-50 transition flex items-center gap-3 group">
                                     <div className="w-6 h-6 rounded-full border-2 border-orange-300 group-hover:bg-orange-400"></div>
                                     <span className="font-medium text-gray-700">{opt}</span>
                                 </button>
                             ))}
                         </div>
                     </div>
                </div>

                {/* Sidebar Stats */}
                <div className="flex flex-col gap-4 w-64">
                    <div className="bg-[#4FC3F7] p-4 rounded-2xl border-4 border-white shadow-lg text-white text-center transform rotate-1">
                        <p className="font-bold text-2xl drop-shadow-md flex items-center justify-center gap-2">
                            Đúng: <span className="text-yellow-300">{score.correct}</span>
                        </p>
                        <p className="text-sm opacity-90 font-medium">/ 49 từ</p>
                    </div>
                    <div className="bg-[#4DB6AC] p-4 rounded-2xl border-4 border-white shadow-lg text-white text-center transform -rotate-1">
                        <p className="font-bold text-2xl drop-shadow-md flex items-center justify-center gap-2">
                             Sai: <span className="text-red-100">{score.wrong}</span>
                        </p>
                         <p className="text-sm opacity-90 font-medium">/ 49 từ</p>
                    </div>

                    <button 
                        onClick={handleNext}
                        className="bg-[#FF6F00] hover:bg-[#FF8F00] text-white font-bold text-xl py-3 px-6 rounded-2xl border-b-4 border-[#E65100] shadow-lg transform active:translate-y-1 active:border-b-0 transition-all mt-8"
                     >
                        Kết thúc
                     </button>
                </div>
            </div>
        </GameLayout>
      )
  }

  return (
    <div className="max-w-full mx-auto pb-10">
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Left/Main Column */}
           <div className="lg:col-span-2">
                {/* Header for Page */}
                {viewMode === 'overview' && (
                    <div className="mb-2">
                        <nav className="text-xs text-gray-500 mb-2 flex items-center gap-1 flex-wrap">
                            <span>Trang chủ</span> <ChevronRight size={12}/>
                            <span>Danh mục khoá học</span> <ChevronRight size={12}/>
                            <span>Flashcard TOEIC: Học và ghi nhớ từ vựng TOEIC...</span> <ChevronRight size={12}/>
                            <span>Từ vựng Toeic - Nghe Hiểu</span> <ChevronRight size={12}/>
                            <span className="text-[#B71C1C] font-bold">Day 1 - Part 1</span>
                        </nav>
                        <h1 className="text-xl font-bold text-gray-900 mb-1">Day 1 - Part 1</h1>
                    </div>
                )}

                {viewMode === 'overview' && <OverviewView />}
                {viewMode === 'flashcard' && <FlashcardMode />}
                {viewMode === 'pronunciation' && <PronunciationMode />}
                {viewMode === 'quiz' && <QuizMode />}
           </div>

           {/* Right Sidebar */}
           {viewMode === 'overview' && (
               <div className="space-y-6">
                   <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-4 border-b border-gray-100 font-bold text-gray-800">Danh sách bài học</div>
                        <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <button key={`d${i}`} className={`w-full flex items-center gap-3 p-4 text-sm border-b border-gray-100 transition text-left ${i === 1 ? 'bg-red-50 text-primary font-bold border-l-4 border-primary' : 'hover:bg-gray-50 text-gray-600'}`}>
                                    <List size={16} className="shrink-0" />
                                    Day {i} - Part {Math.ceil(i/2)}
                                </button>
                            ))}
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
                                <div className="p-1 bg-yellow-100 rounded text-yellow-600"><Trophy size={14} fill="currentColor" /></div>
                                <span className="text-gray-600">Điểm kinh nghiệm:</span>
                                <span className="font-bold text-gray-900">175</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="p-1 bg-orange-100 rounded text-orange-600"><Clock size={14} /></div>
                                <span className="text-gray-600">Bài học gần đây:</span>
                                <span className="font-bold text-red-600">Day 1 - Part 1</span>
                            </div>
                        </div>
                    </div>

                    {/* Utilities */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 className="font-bold text-[#B71C1C] mb-4 text-base">Tiện ích</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                                <List className="text-gray-500" size={20} />
                                <span className="text-gray-600 flex-1 text-sm">Tài liệu:</span>
                                <span className="font-bold text-[#B71C1C]">0</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <FileText className="text-gray-500" size={20} />
                                <span className="text-gray-600 flex-1 text-sm">Ghi chú:</span>
                                <span className="font-bold text-[#B71C1C]">0</span>
                            </div>
                        </div>
                    </div>
               </div>
           )}
       </div>
    </div>
  );
};