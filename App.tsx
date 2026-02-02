import React, { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { CourseCard } from './components/CourseCard';
import { AuthModal } from './components/AuthModal';
import { MyCourses } from './components/MyCourses';
import { MyCourseDetail } from './components/MyCourseDetail';
import { LessonDetail } from './components/LessonDetail';
import { ExamDetail } from './components/ExamDetail';
import { FillInBlankDetail } from './components/FillInBlankDetail';
import { VocabularyDetail } from './components/VocabularyDetail';
import { UserProfile } from './components/UserProfile';
import { CoursePreview } from './components/CoursePreview';
import { Checkout } from './components/Checkout';
import { OrderHistory } from './components/OrderHistory';
import { Reservation } from './components/Reservation';
import { courseService } from './services/courseService';
import { Course, User } from './types';
import { CATEGORIES } from './constants';
import { MessageSquare, ArrowUp, Search as SearchIcon } from 'lucide-react';

const App: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Navigation State for My Courses
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [activeExamId, setActiveExamId] = useState<string | null>(null);
  const [activeFillInBlankId, setActiveFillInBlankId] = useState<string | null>(null);
  const [activeVocabularyId, setActiveVocabularyId] = useState<string | null>(null);
  
  // New State for Profile & History & Reservation
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  // New State for Sales Flow
  const [previewCourseId, setPreviewCourseId] = useState<string | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const data = await courseService.getAll();
        setCourses(data);
      } catch (error) {
        console.error('Failed to fetch courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryName = (id: string) => CATEGORIES.find(c => c.id === id)?.name || 'Danh sách khóa học';

  // Handle Category Selection
  const handleSelectCategory = (id: string) => {
    setSelectedCategory(id);
    setActiveCourseId(null); 
    setActiveLessonId(null);
    setActiveExamId(null);
    setActiveFillInBlankId(null);
    setActiveVocabularyId(null);
    setIsProfileOpen(false);
    setIsOrderHistoryOpen(false);
    setIsReservationOpen(false);
    setPreviewCourseId(null);
    setIsCheckoutOpen(false);
    setIsSidebarOpen(false); 
  };

  const resetAllNavigation = () => {
      setActiveCourseId(null);
      setActiveLessonId(null);
      setActiveExamId(null);
      setActiveFillInBlankId(null);
      setActiveVocabularyId(null);
      setIsProfileOpen(false);
      setIsOrderHistoryOpen(false);
      setIsReservationOpen(false);
      setPreviewCourseId(null);
      setIsCheckoutOpen(false);
  };

  // Helper to find course object
  const getPreviewCourse = () => courses.find(c => c.id === previewCourseId);

  return (
    <div className="flex min-h-screen bg-background text-text font-sans">
      {/* Sidebar */}
      <Sidebar 
        selectedCategory={selectedCategory} 
        onSelectCategory={handleSelectCategory} 
        isOpen={isSidebarOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
            onSearch={setSearchQuery} 
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            user={user}
            onOpenAuth={() => setIsAuthModalOpen(true)}
            onLogout={() => {
                setUser(null);
                resetAllNavigation();
                if (selectedCategory === 'my-courses') {
                    setSelectedCategory('all');
                }
            }}
            onProfileClick={() => {
                setIsProfileOpen(true);
                // Reset other views
                setActiveCourseId(null);
                setActiveLessonId(null);
                setActiveExamId(null);
                setActiveFillInBlankId(null);
                setActiveVocabularyId(null);
                setIsOrderHistoryOpen(false);
                setIsReservationOpen(false);
                setPreviewCourseId(null);
                setIsCheckoutOpen(false);
            }}
            onOrderHistoryClick={() => {
                setIsOrderHistoryOpen(true);
                // Reset other views
                setIsProfileOpen(false);
                setIsReservationOpen(false);
                setActiveCourseId(null);
                setActiveLessonId(null);
                setActiveExamId(null);
                setActiveFillInBlankId(null);
                setActiveVocabularyId(null);
                setPreviewCourseId(null);
                setIsCheckoutOpen(false);
            }}
            onReservationClick={() => {
                setIsReservationOpen(true);
                // Reset other views
                setIsOrderHistoryOpen(false);
                setIsProfileOpen(false);
                setActiveCourseId(null);
                setActiveLessonId(null);
                setActiveExamId(null);
                setActiveFillInBlankId(null);
                setActiveVocabularyId(null);
                setPreviewCourseId(null);
                setIsCheckoutOpen(false);
            }}
        />

        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {/* Prioritize Profile/History/Reservation Views */}
          {user && isProfileOpen ? (
              <UserProfile 
                user={user} 
                onBack={() => setIsProfileOpen(false)} 
              />
          ) : user && isReservationOpen ? (
              <Reservation 
                user={user} 
                onBack={() => setIsReservationOpen(false)} 
              />
          ) : user && isOrderHistoryOpen ? (
              <OrderHistory 
                user={user} 
                onBack={() => setIsOrderHistoryOpen(false)} 
              />
          ) : isCheckoutOpen && previewCourseId ? (
              <Checkout 
                  course={getPreviewCourse()!}
                  onBack={() => setIsCheckoutOpen(false)}
              />
          ) : previewCourseId ? (
              <CoursePreview 
                  course={getPreviewCourse()!}
                  onBack={() => setPreviewCourseId(null)}
                  onBuy={() => setIsCheckoutOpen(true)}
              />
          ) : selectedCategory === 'my-courses' ? (
             user ? (
                 activeVocabularyId ? (
                     <VocabularyDetail 
                        onBack={() => setActiveVocabularyId(null)}
                        user={user}
                     />
                 ) : activeFillInBlankId ? (
                     <FillInBlankDetail 
                        onBack={() => setActiveFillInBlankId(null)}
                        user={user}
                     />
                 ) : activeExamId ? (
                     <ExamDetail 
                        onBack={() => setActiveExamId(null)}
                        user={user}
                     />
                 ) : activeLessonId ? (
                     <LessonDetail 
                        onBack={() => setActiveLessonId(null)}
                        user={user}
                        onExamSelect={(examId) => setActiveExamId(examId)}
                     />
                 ) : activeCourseId ? (
                     <MyCourseDetail 
                        onBack={() => setActiveCourseId(null)} 
                        user={user}
                        onLessonSelect={(lessonId) => {
                             if (lessonId === 'fill-in-blank-1') {
                                 setActiveFillInBlankId('fill-1');
                             } else if (lessonId === 'vocab-1') {
                                 setActiveVocabularyId('vocab-1');
                             } else if (lessonId.includes('lesson-2')) {
                                 // Simulate direct link to online exam for part 2 items
                                 setActiveExamId('exam-1');
                             } else {
                                 setActiveLessonId(lessonId);
                             }
                        }}
                     />
                 ) : (
                    <MyCourses onCourseSelect={setActiveCourseId} />
                 )
             ) : (
                 <div className="flex flex-col items-center justify-center h-full text-center py-20">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
                        <GraduationCapIcon size={40} className="text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Bạn chưa đăng nhập</h2>
                    <p className="text-gray-600 mb-8 max-w-md">Vui lòng đăng nhập để xem các khóa học bạn đã đăng ký và theo dõi tiến độ học tập.</p>
                    <button 
                        onClick={() => setIsAuthModalOpen(true)} 
                        className="bg-primary hover:bg-[#B71C1C] text-white px-8 py-3 rounded-lg font-bold shadow-lg transition-transform hover:-translate-y-1"
                    >
                        Đăng nhập ngay
                    </button>
                 </div>
             )
          ) : (
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {selectedCategory === 'all' ? `Tất cả khóa học (${filteredCourses.length} Khóa học)` : getCategoryName(selectedCategory)}
                </h2>
                {searchQuery && (
                    <p className="text-sm text-gray-500">Kết quả tìm kiếm cho: "{searchQuery}"</p>
                )}
                </div>

                {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-white rounded-xl h-80 shadow-sm animate-pulse">
                        <div className="h-40 bg-gray-200 rounded-t-xl"></div>
                        <div className="p-4 space-y-3">
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                            <div className="h-8 bg-gray-200 rounded w-full mt-6"></div>
                        </div>
                    </div>
                    ))}
                </div>
                ) : filteredCourses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredCourses.map((course) => (
                    <CourseCard 
                        key={course.id} 
                        course={course} 
                        onClick={() => setPreviewCourseId(course.id)}
                    />
                    ))}
                </div>
                ) : (
                <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                    <SearchIcon size={48} className="mb-4 text-gray-300" />
                    <p>Không tìm thấy khóa học nào.</p>
                </div>
                )}
            </div>
          )}
        </main>
      </div>

      {/* Floating Chat Button (Zalo style) - Hidden in lesson view to avoid clutter if desired, but keeping for consistency */}
      {!activeLessonId && !activeExamId && !activeFillInBlankId && !activeVocabularyId && !isCheckoutOpen && (
        <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
            <button className="bg-white text-blue-500 p-3 rounded-full shadow-lg hover:-translate-y-1 transition border border-blue-100">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Icon_of_Zalo.svg/1200px-Icon_of_Zalo.svg.png" className="w-8 h-8" alt="Zalo" />
            </button>
        </div>
      )}

      {/* Authentication Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onLoginSuccess={(userData) => setUser(userData)}
      />

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

// Helper icon
const GraduationCapIcon = ({ size, className }: { size: number, className: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
);

export default App;