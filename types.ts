
export enum PhotoStyle {
  RUSTIC = 'rustic',
  MODERN = 'modern',
  SOCIAL = 'social',
}

export interface Dish {
  id: string;
  name: string;
  imageUrl: string | null;
  status: 'pending' | 'loading' | 'success' | 'error';
}
