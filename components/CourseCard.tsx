import React from 'react';
import { Course } from '../types';
import { formatCurrency } from '../constants';
import { PlayCircle, Radio, BookOpen, Smartphone, Layers, Heart } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  hidePrice?: boolean;
  showFavorite?: boolean;
  onClick?: () => void;
}

interface TagIconProps {
  type: string;
}

const TagIcon: React.FC<TagIconProps> = ({ type }) => {
  switch (type) {
    case 'video': return <PlayCircle size={14} className="mr-1" />;
    case 'livestream': return <Radio size={14} className="mr-1" />;
    case 'solution': return <BookOpen size={14} className="mr-1" />;
    case 'web-app': return <Smartphone size={14} className="mr-1" />;
    default: return <Layers size={14} className="mr-1" />;
  }
};

interface TagBadgeProps {
  type: string;
  label: string;
}

const TagBadge: React.FC<TagBadgeProps> = ({ type, label }) => {
  let bgClass = 'bg-gray-100 text-gray-700';
  
  if (type === 'video') bgClass = 'bg-red-600 text-white';
  else if (type === 'livestream') bgClass = 'bg-orange-500 text-white';
  else if (type === 'solution') bgClass = 'bg-red-800 text-white';
  else if (type === 'web-app') bgClass = 'bg-red-700 text-white';
  else if (type === 'flashcard') bgClass = 'bg-pink-600 text-white';
  
  return (
    <span className={`${bgClass} flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide mr-1 mb-1`}>
      <TagIcon type={type} />
      {label}
    </span>
  );
};

export const CourseCard: React.FC<CourseCardProps> = ({ course, hidePrice = false, showFavorite = false, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col h-full group cursor-pointer relative"
    >
      
      {showFavorite && (
        <button className="absolute top-2 right-2 z-10 p-1.5 bg-white/80 backdrop-blur-sm rounded-full text-red-500 hover:bg-white transition-colors">
          <Heart size={16} fill="currentColor" />
        </button>
      )}

      <div className="relative aspect-video overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        {course.year && (
          <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded shadow-md">
            {course.year}
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-gray-800 text-sm leading-snug mb-3 line-clamp-2 min-h-[40px]">
          {course.title}
        </h3>
        
        <div className="flex flex-wrap mb-auto">
          {course.tags.map((tag, idx) => (
            <TagBadge key={idx} type={tag.type} label={tag.label} />
          ))}
        </div>
        
        {!hidePrice && (
          <div className="mt-4 pt-3 border-t border-gray-50 border-dashed flex items-end justify-end">
            <div className="text-right">
              {course.originalPrice && (
                <p className="text-xs text-gray-400 line-through mb-1">
                  {formatCurrency(course.originalPrice)}
                </p>
              )}
              <p className="text-[#B71C1C] font-bold text-lg">
                {formatCurrency(course.price)}
              </p>
            </div>
          </div>
        )}

        {hidePrice && (
           <div className="mt-4 pt-3 border-t border-gray-50 border-dashed">
              <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                 <div className="bg-green-500 h-2 rounded-full" style={{ width: '0%' }}></div>
              </div>
              <p className="text-xs text-gray-500 text-right">0% hoàn thành</p>
           </div>
        )}
      </div>
    </div>
  );
};