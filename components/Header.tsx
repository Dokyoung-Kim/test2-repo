
import React from 'react';

export function Header(): React.JSX.Element {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-700">
      <div className="container mx-auto px-4 md:px-8 py-4">
        <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
          가상 푸드 포토그래퍼 AI
        </h1>
        <p className="text-gray-400 text-sm mt-1">메뉴를 현실로, AI가 당신의 요리를 촬영합니다.</p>
      </div>
    </header>
  );
}
