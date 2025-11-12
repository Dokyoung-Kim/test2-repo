
import React from 'react';
import { Dish } from '../types';
import { ImageCard } from './ImageCard';
import { PhotoIcon } from './icons/PhotoIcon';

interface ImageGalleryProps {
  dishes: Dish[];
}

export function ImageGallery({ dishes }: ImageGalleryProps): React.JSX.Element {
  if (dishes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center text-gray-500 border-2 border-dashed border-gray-700 rounded-2xl p-12 h-96">
        <PhotoIcon className="w-16 h-16 mb-4 text-gray-600" />
        <h3 className="text-xl font-semibold text-gray-400">사진 갤러리</h3>
        <p className="mt-2 max-w-sm">메뉴를 입력하고 스타일을 선택한 후 '사진 생성하기' 버튼을 누르면 AI가 생성한 음식 사진이 여기에 표시됩니다.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {dishes.map((dish) => (
        <ImageCard key={dish.id} dish={dish} />
      ))}
    </div>
  );
}
