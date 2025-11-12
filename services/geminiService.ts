
import { GoogleGenAI } from "@google/genai";
import { PhotoStyle } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY 환경 변수가 설정되지 않았습니다.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

function getPromptForStyle(dishName: string, style: PhotoStyle): string {
  const corePrompt = `award-winning professional food photography of "${dishName}", a korean dish. hyperrealistic, cinematic lighting, 8k, epic composition, extremely detailed, delicious looking.`;

  switch (style) {
    case PhotoStyle.RUSTIC:
      return `${corePrompt} a rustic dark moody style, on a dark weathered wooden table, with warm, soft, low-key ambient lighting, garnished with fresh herbs.`;
    case PhotoStyle.MODERN:
      return `${corePrompt} a bright and modern minimalist style, on a clean white marble surface, with bright natural light, clean aesthetic, simple elegant plating.`;
    case PhotoStyle.SOCIAL:
      return `${corePrompt} a vibrant social media flat lay style, top-down shot (bird's eye view), on a colorful, slightly textured background, with complementary ingredients scattered around, looks fresh and very appealing, Instagram-worthy.`;
    default:
      return corePrompt;
  }
}

export async function generateFoodImage(dishName: string, style: PhotoStyle): Promise<string> {
  try {
    const prompt = getPromptForStyle(dishName, style);
    
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '4:3',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error("AI가 이미지를 반환하지 않았습니다.");
    }
  } catch (error) {
    console.error("Gemini API 호출 중 오류 발생:", error);
    throw new Error("이미지 생성에 실패했습니다. API 키와 할당량을 확인해주세요.");
  }
}
