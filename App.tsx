
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { MenuInput } from './components/MenuInput';
import { ImageGallery } from './components/ImageGallery';
import { PhotoStyle, Dish } from './types';
import { generateFoodImage } from './services/geminiService';

export default function App(): React.JSX.Element {
  const [menuText, setMenuText] = useState('');
  const [photoStyle, setPhotoStyle] = useState<PhotoStyle>(PhotoStyle.MODERN);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (isGenerating || !menuText.trim()) {
      if (!menuText.trim()) {
        setError('메뉴를 입력해주세요.');
      }
      return;
    }

    setIsGenerating(true);
    setError(null);

    const dishNames = menuText.split('\n').filter(line => line.trim() !== '');
    const initialDishes: Dish[] = dishNames.map((name, index) => ({
      id: `${name.trim()}-${index}`,
      name: name.trim(),
      imageUrl: null,
      status: 'pending',
    }));
    setDishes(initialDishes);

    await Promise.all(
      initialDishes.map(async (dish) => {
        setDishes(prev => prev.map(d => d.id === dish.id ? { ...d, status: 'loading' } : d));
        try {
          const url = await generateFoodImage(dish.name, photoStyle);
          setDishes(prev => prev.map(d => d.id === dish.id ? { ...d, imageUrl: url, status: 'success' } : d));
        } catch (e) {
          console.error(`'${dish.name}' 이미지 생성 실패:`, e);
          setDishes(prev => prev.map(d => d.id === dish.id ? { ...d, status: 'error' } : d));
          setError(`'${dish.name}' 이미지 생성 중 오류가 발생했습니다. 나중에 다시 시도해주세요.`);
        }
      })
    );

    setIsGenerating(false);
  }, [menuText, photoStyle, isGenerating]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1 lg:sticky top-8 bg-gray-800 p-6 rounded-2xl shadow-lg">
            <MenuInput
              menuText={menuText}
              setMenuText={setMenuText}
              photoStyle={photoStyle}
              setPhotoStyle={setPhotoStyle}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
          </div>
          <div className="lg:col-span-2">
            {error && <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg mb-6" role="alert">{error}</div>}
            <ImageGallery dishes={dishes} />
          </div>
        </div>
      </main>
    </div>
  );
}
