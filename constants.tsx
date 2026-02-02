import { Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'Tất cả khoá học' },
  { id: 'combo-2027', name: 'COMBO PRO3M VÀ PRO3M PLUS 2027' },
  { id: 'combo-2026', name: 'COMBO CẤP TỐC + PRO3M PLUS 2026' },
  { id: 'pro3m-2026', name: 'COMBO PRO3M VÀ PRO3M PLUS 2026' },
  { id: 'grade-10', name: 'BỨT PHÁ ĐIỂM THI VÀO 10 (2026)' },
  { id: 'toeic-2', name: 'TOEIC 2 KĨ NĂNG' },
  { id: 'combo-root', name: 'COMBO LẤY GỐC TIẾNG ANH & ÔN THI TOEIC CẤP TỐC' },
  { id: 'toeic-4', name: 'TOEIC 4 KĨ NĂNG' },
  { id: 'basic', name: 'TIẾNG ANH CĂN BẢN' },
  { id: 'captoc-2026', name: 'COMBO CẤP TỐC 2026' },
  { id: 'target-8-2026', name: 'PRO3M – MỤC TIÊU 8+ (2026)' },
  { id: 'target-9-2026', name: 'PRO3M PLUS – MỤC TIÊU 9+ (2026)' },
  { id: 'target-8-2027', name: 'PRO3M – MỤC TIÊU 8+ (2027)' },
  { id: 'target-9-2027', name: 'PRO3M PLUS – MỤC TIÊU 9+ (2027)' },
];

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })
    .format(amount)
    .replace('₫', 'VNĐ');
};