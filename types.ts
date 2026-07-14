export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  description: string;
  functionality: string;
  longDescription?: string;
  originalPrice: number;
  discountedPrice: number;
  image: string;
  howToUse: string;
  ingredients: string[];
  benefits: string[];
  skinType: string;
  texture: string;
  size?: string;
}

export enum Category {
  LIMPEZA = 'Limpeza Facial',
  TONERS = 'Toners & Toner Pads',
  SERUNS = 'Séruns & Ampoules',
  HIDRATANTES = 'Hidratantes',
  MASCARAS = 'Máscaras',
  OLHOS = 'Área dos Olhos',
  CORPORAL = 'Cuidados Corporais',
  PROTETOR = 'Proteção Solar',
  KITS = 'Kits',
}

export interface CartItem extends Product {
  quantity: number;
}
