
import React from 'react';
import { Dish } from '../types';

interface ImageCardProps {
  dish: Dish;
}

export function ImageCard({ dish }: ImageCardProps): React.JSX.Element {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-all duration-300 animate-fade-in">
      <div className="aspect-w-4 aspect-h-3 bg-gray-700">
        {dish.status === 'loading' && (
          <div className="w-full h-full flex items-center justify-center">
            <div className="flex flex-col items-center text-gray-400">
              <svg className="animate-spin h-8 w-8 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="mt-3 text-sm">사진 촬영 중...</span>
            </div>
          </div>
        )}
        {dish.status === 'success' && dish.imageUrl && (
          <img src={dish.imageUrl} alt={dish.name} className="w-full h-full object-cover" />
        )}
        {dish.status === 'error' && (
          <div className="w-full h-full flex items-center justify-center bg-red-900/50">
             <div className="text-center text-red-300">
                <p>⚠️</p>
                <p className="text-sm font-medium">생성 실패</p>
            </div>
          </div>
        )}
      </div>
      <div className="p-4">
        <h4 className="font-bold text-lg truncate text-gray-200">{dish.name}</h4>
      </div>
    </div>
  );
}

// Add a simple fade-in animation using CSS
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}
`;
document.head.appendChild(style);
