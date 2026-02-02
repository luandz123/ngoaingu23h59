import React, { useState } from 'react';
import { User } from '../types';
import { ChevronRight, Home, Calendar, Clock, CheckCircle, XCircle, AlertCircle, FileText } from 'lucide-react';
import { formatCurrency } from '../constants';

interface OrderHistoryProps {
  user: User;
  onBack: () => void;
}

// Mock Data
const MOCK_ORDERS = [
  {
    id: 'WPGEHE',
    date: '31/01/2026',
    time: '10:51:48',
    total: 850000,
    status: 'pending_activation', // or 'success'
    activationStatus: '0/1',
    paymentStatus: 'Chưa kích hoạt', // Text from screenshot
    items: [
      {
        id: 'c1',
        title: 'Luyện giải đề dự đoán thi vào 10',
        thumbnail: 'https://picsum.photos/seed/course1/100/100', // Small thumb
        price: 850000,
        duration: 'Không có',
        code: 'Đang chờ'
      }
    ]
  },
  {
    id: 'ORD-2025-10',
    date: '18/10/2025',
    time: '23:08:17',
    total: 2400000,
    status: 'success',
    activationStatus: '5/5',
    paymentStatus: 'Thanh toán thành công',
    items: [
       {
        id: 'c2',
        title: 'Combo Toeic 4 kỹ năng 8 tháng',
        thumbnail: 'https://picsum.photos/seed/toeic4/100/100',
        price: 2400000,
        duration: '8 tháng',
        code: 'Đã kích hoạt'
      }
    ]
  },
  {
    id: 'ORD-2025-05',
    date: '18/05/2025',
    time: '22:29:18',
    total: 1300000,
    status: 'success',
    activationStatus: '3/3',
    paymentStatus: 'Thanh toán thành công',
    items: [
      {
        id: 'c3',
        title: 'VIP 90 PLUS 2025',
        thumbnail: 'https://picsum.photos/seed/vip90/100/100',
        price: 1300000,
        duration: '1 năm',
        code: 'Đã kích hoạt'
      }
    ]
  }
];

export const OrderHistory: React.FC<OrderHistoryProps> = ({ user, onBack }) => {
  const [selectedOrderId, setSelectedOrderId] = useState(MOCK_ORDERS[0].id);

  const selectedOrder = MOCK_ORDERS.find(o => o.id === selectedOrderId) || MOCK_ORDERS[0];

  return (
    <div className="max-w-7xl mx-auto pb-10">
       {/* Breadcrumb */}
       <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
            <button onClick={onBack} className="hover:text-primary flex items-center gap-1">
                <Home size={14} /> Trang chủ
            </button>
            <ChevronRight size={14} />
            <span className="text-gray-900 font-bold">Lịch sử đơn hàng</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Order List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden h-fit">
                <div className="p-4 border-b border-gray-100 font-bold text-gray-900">
                    Lịch sử đơn hàng
                </div>
                <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto custom-scrollbar">
                    {MOCK_ORDERS.map(order => (
                        <div 
                            key={order.id}
                            onClick={() => setSelectedOrderId(order.id)}
                            className={`p-4 cursor-pointer transition hover:bg-blue-50 ${selectedOrder.id === order.id ? 'bg-blue-50 border-l-4 border-blue-500' : 'border-l-4 border-transparent'}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <span className="font-bold text-gray-800 text-sm">{order.date}</span>
                                <span className="text-xs font-bold text-gray-600">Đã kích hoạt: {order.activationStatus}</span>
                            </div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-xs text-gray-500">{order.time}</span>
                                <span className="font-bold text-[#B71C1C] text-sm">{formatCurrency(order.total)}</span>
                            </div>
                            <div className="text-xs font-medium text-[#B71C1C] mb-1 line-clamp-1">
                                {order.items[0].title}
                            </div>
                            <div className={`text-xs ${order.status === 'success' ? 'text-green-600' : 'text-gray-500'}`}>
                                {order.paymentStatus}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right: Order Detail */}
            <div className="lg:col-span-2 space-y-6">
                {/* Info Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 text-sm">
                        <div className="p-4 border-b md:border-b-0 md:border-r border-gray-100">
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-600">Ngày mua hàng</span>
                                <span className="font-bold text-gray-900">{selectedOrder.date}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Mã đơn hàng</span>
                                <span className="font-bold text-gray-900 uppercase">{selectedOrder.id}</span>
                            </div>
                        </div>
                        <div className="p-4 flex flex-col justify-center items-end bg-gray-50/50">
                             <span className="text-gray-600 text-xs mb-1">Tổng giá trị:</span>
                             <span className="text-xl font-bold text-[#B71C1C]">{formatCurrency(selectedOrder.total)}</span>
                        </div>
                    </div>
                </div>

                {/* Items List */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden p-4 space-y-4">
                    {selectedOrder.items.map(item => (
                        <div key={item.id} className="flex gap-4 p-4 border border-gray-200 rounded-lg bg-white">
                            <div className="w-24 h-16 shrink-0">
                                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover rounded" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="font-bold text-[#B71C1C] text-sm mb-2 line-clamp-2 hover:underline cursor-pointer">{item.title}</h4>
                                <div className="bg-[#B71C1C] text-white text-[10px] font-bold px-2 py-0.5 inline-block rounded mb-1">
                                    COMBO
                                </div>
                            </div>
                            <div className="text-right shrink-0">
                                <div className="font-bold text-gray-900 text-sm mb-1">{formatCurrency(item.price)}</div>
                                <div className="text-xs text-gray-500 mb-0.5">Thời lượng: <span className="font-bold text-gray-800">{item.duration}</span></div>
                                <div className="text-xs text-gray-500">Mã code: <span className="font-bold text-[#B71C1C]">{item.code}</span></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  )
}
