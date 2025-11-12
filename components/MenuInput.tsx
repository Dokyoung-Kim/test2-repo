
import React from 'react';
import { PhotoStyle } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';

interface MenuInputProps {
  menuText: string;
  setMenuText: (text: string) => void;
  photoStyle: PhotoStyle;
  setPhotoStyle: (style: PhotoStyle) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

const styleOptions = [
  { id: PhotoStyle.MODERN, label: '밝음/모던' },
  { id: PhotoStyle.RUSTIC, label: '러스틱/다크' },
  { id: PhotoStyle.SOCIAL, label: '소셜 미디어' },
];

export function MenuInput({ menuText, setMenuText, photoStyle, setPhotoStyle, onGenerate, isGenerating }: MenuInputProps): React.JSX.Element {
  return (
    <div className="flex flex-col space-y-6">
      <div>
        <label htmlFor="menu-input" className="block text-lg font-medium text-gray-200 mb-2">
          메뉴 입력
        </label>
        <textarea
          id="menu-input"
          rows={10}
          className="w-full p-4 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-gray-200 placeholder-gray-500"
          placeholder="한 줄에 하나의 메뉴 이름을 입력하세요. 예:&#10;김치찌개&#10;된장찌개&#10;제육볶음"
          value={menuText}
          onChange={(e) => setMenuText(e.target.value)}
          disabled={isGenerating}
        />
        <p className="text-xs text-gray-500 mt-2">팁: 각 줄에 하나의 요리만 입력하면 가장 좋은 결과를 얻을 수 있습니다.</p>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-200 mb-3">사진 스타일 선택</h3>
        <div className="grid grid-cols-3 gap-2">
          {styleOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setPhotoStyle(option.id)}
              disabled={isGenerating}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 ${
                photoStyle === option.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg transform hover:scale-105"
      >
        {isGenerating ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            AI가 촬영 중...
          </>
        ) : (
          <>
            <SparklesIcon className="w-6 h-6 mr-2" />
            사진 생성하기
          </>
        )}
      </button>
    </div>
  );
}
