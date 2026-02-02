import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, ArrowLeft, Building, 
  CreditCard, Clock, MessageSquare
} from 'lucide-react';
import { Course } from '../types';
import { formatCurrency } from '../constants';

interface CheckoutProps {
  course: Course;
  onBack: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ course, onBack }) => {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')} : ${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-6xl mx-auto pb-10">
        
        {/* Header */}
        <h1 className="text-2xl font-bold text-[#B71C1C] text-center mb-8">
            Thanh toán đơn hàng
        </h1>

        {/* Stepper */}
        <div className="flex items-center justify-center mb-10 max-w-2xl mx-auto">
            <div className="flex flex-col items-center relative z-10">
                <div className="w-8 h-8 rounded-full border-2 border-[#B71C1C] text-[#B71C1C] bg-white flex items-center justify-center font-bold mb-2">
                    <CheckCircle size={16} fill="currentColor" className="text-white bg-[#B71C1C] rounded-full" />
                </div>
                <span className="text-xs font-bold text-[#B71C1C] absolute top-10 whitespace-nowrap">Xác nhận thông tin đơn hàng</span>
            </div>
            <div className="h-1 bg-[#B71C1C] flex-1 mx-2 mb-6"></div>
            <div className="flex flex-col items-center relative z-10">
                <div className="w-8 h-8 rounded-full border-2 border-[#B71C1C] text-[#B71C1C] bg-white flex items-center justify-center font-bold mb-2">
                    2
                </div>
                <span className="text-xs font-bold text-gray-800 absolute top-10 whitespace-nowrap">Xác nhận thanh toán</span>
            </div>
            <div className="h-1 bg-gray-200 flex-1 mx-2 mb-6"></div>
            <div className="flex flex-col items-center relative z-10">
                 <div className="w-8 h-8 rounded-full border-2 border-gray-200 text-gray-400 bg-white flex items-center justify-center font-bold mb-2">
                    3
                </div>
                <span className="text-xs font-medium text-gray-400 absolute top-10 whitespace-nowrap">Hoàn tất thanh toán</span>
            </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
            
            {/* Left: Order Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">
                    Thông tin đơn hàng
                </h2>

                <div className="space-y-6">
                    <div>
                        <p className="text-sm text-gray-500 mb-1">Số tiền thanh toán</p>
                        <p className="text-2xl font-bold text-[#B71C1C]">{formatCurrency(course.price || 850000)}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500 mb-1">Mã đơn hàng</p>
                        <p className="font-bold text-gray-800">5513340466495488</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500 mb-1">Mô tả</p>
                        <p className="font-medium text-gray-800">{course.title}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500 mb-1">Nhà cung cấp</p>
                        <div className="flex items-center gap-3">
                             {/* Mock logo */}
                             <div className="w-10 h-6 border border-gray-200 flex items-center justify-center text-[8px] text-gray-400 bg-gray-50">LOGO</div>
                             <p className="font-bold text-sm text-gray-900 uppercase">CÔNG TY TNHH TIẾNG ANH CÔ MAI PHƯƠNG</p>
                        </div>
                    </div>

                    <div className="flex justify-between">
                         <div>
                            <p className="text-sm text-gray-500 mb-1">Ngân hàng</p>
                            <p className="font-bold text-gray-800 text-right">Vietcombank</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Chi nhánh</p>
                            <p className="font-bold text-gray-800 text-right">Hùng Vương</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: QR Code */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
                 <div className="mb-6 flex items-center justify-center gap-2 text-[#B71C1C] bg-red-50 px-4 py-2 rounded-lg w-full max-w-sm">
                     <span className="text-sm">Đơn hàng sẽ hết hạn sau</span>
                     <span className="font-bold font-mono text-lg bg-[#B71C1C] text-white px-2 py-0.5 rounded ml-1">
                        {formatTime(timeLeft).split(':')[0]}
                     </span>
                     <span className="font-bold text-lg">:</span>
                     <span className="font-bold font-mono text-lg bg-[#B71C1C] text-white px-2 py-0.5 rounded">
                         {formatTime(timeLeft).split(':')[1]}
                     </span>
                 </div>

                 {/* QR Placeholder */}
                 <div className="relative p-2 border-2 border-blue-400 rounded-xl mb-6 max-w-[280px]">
                     <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=PaymentForOrder5513340466495488`} 
                        alt="QR Code" 
                        className="w-full h-auto"
                     />
                     {/* Corner Brackets */}
                     <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-xl -mt-1 -ml-1"></div>
                     <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-xl -mt-1 -mr-1"></div>
                     <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-xl -mb-1 -ml-1"></div>
                     <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-xl -mb-1 -mr-1"></div>
                 </div>

                 <p className="text-sm text-gray-600">
                    Quét mã QR bằng ứng dụng Ngân hàng / Ví điện tử để thanh toán
                 </p>
            </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8">
            <button 
                onClick={onBack}
                className="flex items-center gap-2 px-6 py-2 rounded-full border border-[#B71C1C] text-[#B71C1C] font-bold hover:bg-red-50 transition"
            >
                <ArrowLeft size={16} /> Quay lại bước 1
            </button>
        </div>

        {/* Zalo Widget (Visual) */}
        <div className="fixed bottom-6 right-6 z-50">
             <button className="bg-blue-600 p-2 rounded-full shadow-lg hover:scale-105 transition">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Icon_of_Zalo.svg/1200px-Icon_of_Zalo.svg.png" className="w-10 h-10" alt="Zalo" />
            </button>
        </div>
    </div>
  );
};
