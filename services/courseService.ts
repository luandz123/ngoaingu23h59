import { Course } from '../types';

// In a real app, this would be your NestJS API endpoint
// const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Luyện giải đề dự đoán thi vào 10',
    thumbnail: 'https://picsum.photos/seed/course1/400/250',
    price: 850000,
    category: 'grade-10',
    tags: [{ type: 'video', label: 'Video' }, { type: 'livestream', label: 'Livestream' }],
  },
  {
    id: '2',
    title: 'Sách Bổ trợ tiếng Anh 12 (theo CT GDPT 2018)',
    thumbnail: 'https://picsum.photos/seed/course2/400/250',
    price: 370000,
    category: 'basic',
    tags: [],
  },
  {
    id: '3',
    title: 'Ngân hàng đề thi tốt nghiệp THPT 2026 (COMBO PRO3M PLUS)',
    thumbnail: 'https://picsum.photos/seed/course3/400/250',
    price: 1050000,
    year: '2026',
    category: 'combo-2026',
    tags: [{ type: 'video', label: 'Video' }, { type: 'solution', label: 'Giải chi tiết' }],
  },
  {
    id: '4',
    title: 'Plus 2: Chinh phục câu hỏi 10 điểm (2026)',
    thumbnail: 'https://picsum.photos/seed/course4/400/250',
    price: 1250000,
    year: '2026',
    category: 'target-9-2026',
    tags: [{ type: 'video', label: 'Video' }],
  },
  {
    id: '5',
    title: 'Anh văn 8-9 (Cơ bản và mở rộng)',
    thumbnail: 'https://picsum.photos/seed/course5/400/250',
    price: 900000,
    category: 'basic',
    tags: [{ type: 'video', label: 'Video' }],
  },
  {
    id: '6',
    title: 'Ngân hàng đề kiểm tra định kì và thi tốt nghiệp THPT (2026)',
    thumbnail: 'https://picsum.photos/seed/course6/400/250',
    price: 1050000,
    year: '2026',
    category: 'combo-2026',
    tags: [{ type: 'video', label: 'Video' }, { type: 'solution', label: 'Giải chi tiết' }],
  },
  {
    id: '7',
    title: 'Nền tảng Từ vựng – Đọc hiểu (2027)',
    thumbnail: 'https://picsum.photos/seed/course7/400/250',
    price: 1250000,
    year: '2027',
    category: 'basic',
    tags: [{ type: 'video', label: 'Video' }, { type: 'livestream', label: 'Livestream' }],
  },
  {
    id: '8',
    title: 'EZVocab Độc quyền: Học và ghi nhớ từ vựng trọng điểm chủ động (2027)',
    thumbnail: 'https://picsum.photos/seed/course8/400/250',
    price: 1150000,
    year: '2027',
    category: 'basic',
    tags: [{ type: 'web-app', label: 'Web+App' }],
  },
  {
    id: '9',
    title: 'Flashcard 3000 từ vựng cốt lõi',
    thumbnail: 'https://picsum.photos/seed/course9/400/250',
    price: 150000,
    category: 'basic',
    tags: [{ type: 'flashcard', label: 'Flashcard' }],
  }
];

export const courseService = {
  getAll: async (): Promise<Course[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_COURSES;
  },

  getMyCourses: async (): Promise<Course[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 400));
    return [
      {
        id: 'mc1',
        title: 'Flashcard TOEIC: Học và ghi nhớ từ vựng TOEIC trọng điểm (2026)',
        thumbnail: 'https://picsum.photos/seed/toeicflash/400/250', 
        price: 0,
        category: 'toeic',
        tags: [{ type: 'flashcard', label: 'Từ vựng trọng điểm' }],
      },
      {
        id: 'mc2',
        title: 'Bổ trợ kĩ năng Nghe - Luyện Nghe điền từ TOEIC',
        thumbnail: 'https://picsum.photos/seed/toeiclisten/400/250',
        price: 0,
        category: 'toeic',
        tags: [{ type: 'video', label: 'Bổ trợ kĩ năng' }]
      },
      {
        id: 'mc3',
        title: 'Luyện thi TOEIC (Nghe - Đọc) cấp tốc mục tiêu 700-850+ (2026)',
        thumbnail: 'https://picsum.photos/seed/toeicfull/400/250',
        price: 0,
        category: 'toeic',
        tags: [{ type: 'video', label: 'Cấp nhật 2026' }]
      }
    ];
  }
};