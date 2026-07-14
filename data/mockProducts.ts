import { Product, Category } from '../types';

const PLACEHOLDER = '/placeholder-product.svg';

/** Preço de mercado (R$) → de/por com 65% de desconto */
const mkt = (market: number) => ({
  originalPrice: Math.round(market * 100) / 100,
  discountedPrice: Math.round(market * 0.35 * 100) / 100,
});

/** Kits em promoção: 65% + 12% extras sobre o preço já promocional */
const mktKit = (market: number) => ({
  originalPrice: Math.round(market * 100) / 100,
  discountedPrice: Math.round(market * 0.35 * 0.88 * 100) / 100,
});

const p = (
  id: string,
  name: string,
  category: Category,
  functionality: string,
  marketPrice: number,
  opts: Partial<Product> & { kitPromo?: boolean } = {}
): Product => {
  const { kitPromo, ...rest } = opts;
  return {
    id,
    name,
    brand: 'medicube',
    category,
    functionality,
    description: rest.description ?? `${name} da medicube — skincare com foco em resultados reais.`,
    ...(kitPromo ? mktKit(marketPrice) : mkt(marketPrice)),
    image: rest.image ?? PLACEHOLDER,
    howToUse: rest.howToUse ?? 'Use conforme a rotina indicada no rótulo, manhã e/ou noite.',
    ingredients: rest.ingredients ?? ['Ativos medicube'],
    benefits: rest.benefits ?? ['Eficácia clínica', 'Textura confortável'],
    skinType: rest.skinType ?? 'Todos os tipos de pele',
    texture: rest.texture ?? 'Skincare',
    size: rest.size,
  };
};

export const products: Product[] = [
  // ========== BESTSELLERS ==========
  // Preços BR: Amazon/Cosmetis ~R$269; Jelly Cream J&B Beauty ~R$269; Vita C ~R$231–339
  p('hb5-6', 'Medicube Zero Pore Pad 2.0', Category.TONERS, 'AHA | BHA | Panthenol | Allantoin', 269, {
    description: 'Pads tonificantes com AHA, BHA, pantenol e alantoína para limpar poros e suavizar a textura. 70 pads (155 g).',
    image: '/zero-pore-pad.png',
    howToUse: 'Após a limpeza, passe o pad no rosto evitando a área dos olhos. Não enxágue.',
    ingredients: ['AHA', 'BHA', 'Panthenol', 'Allantoin', 'Sodium Hyaluronate'],
    benefits: ['Minimiza poros', 'Controla oleosidade', 'Suaviza textura'],
    skinType: 'Pele oleosa e poros dilatados',
    texture: 'Pad tonificante',
    size: '155 g / 70 pads',
  }),
  p('red-ret-b3', 'Medicube Collagen Jelly Cream', Category.HIDRATANTES, 'Collagen | Soluble Collagen | Hydrolyzed Collagen', 269, {
    description: 'Creme em textura jelly com colágeno solúvel e hidrolisado para firmeza e glow. 50 ml.',
    image: '/collagen-jelly-cream.png',
    howToUse: 'Aplique no rosto e pescoço após o sérum, de manhã e/ou à noite.',
    ingredients: ['Collagen', 'Soluble Collagen', 'Hydrolyzed Collagen'],
    benefits: ['Firmeza', 'Elasticidade', 'Glow'],
    texture: 'Jelly cream',
    size: '50 ml',
  }),
  p('vitc12-serum', 'Medicube PDRN Pink Peptide Serum', Category.SERUNS, 'Rose PDRN | 5 Types Peptide Complex', 239, {
    description: 'Sérum com Rose PDRN e complexo de 5 peptídeos para regeneração e glow. 30 ml.',
    image: '/pdrn-pink-peptide-serum.png',
    howToUse: 'Aplique 2–3 gotas no rosto limpo, de manhã e à noite.',
    ingredients: ['Rose PDRN (Sodium DNA)', '5 Types Peptide Complex'],
    benefits: ['Regeneração', 'Elasticidade', 'Glow'],
    texture: 'Sérum',
    size: '30 ml',
  }),
  p('mela-serum-anti', 'Medicube Deep Vita C Capsule Cream', Category.HIDRATANTES, 'Vitamin Water 50% | Niacinamide 5%', 259, {
    description: 'Creme em gel com cápsulas de Vitamina C e Niacinamida 5%. 55 g.',
    image: '/deep-vita-c-capsule-cream.png',
    howToUse: 'Massageie no rosto limpo para liberar as cápsulas de Vitamina C.',
    ingredients: ['Vitamin Water 50%', 'Vitamin C Derivatives', 'Niacinamide 5%'],
    benefits: ['Luminosidade', 'Tom uniforme', 'Antioxidante'],
    texture: 'Gel com cápsulas',
    size: '55 g',
  }),

  // ========== KITS (pacotes no mercado BR/ref. internacional) ==========
  p('kit-7', 'Kit VITA-C — Clareamento Intensivo', Category.KITS, 'Peeling Kójico + Deep Vita C + Máscara PDRN', 549, {
    kitPromo: true,
    description: 'Kit de clareamento com Shot Peeling de Ácido Kójico, Deep Vita C Capsule Cream e máscara PDRN.',
    image: '/kit-vita-c.png',
    benefits: ['Clareamento', 'Luminosidade', 'Uniformização'],
    texture: 'Kit',
  }),
  p('kit-6', 'Kit ZERO — Tratamento Intensivo p/ Poros', Category.KITS, 'Zero Pore Pad + One Day Cream + Máscara Cooling', 599, {
    kitPromo: true,
    description: 'Kit intensivo para poros com pads, creme One Day e máscara Cooling.',
    image: '/kit-zero.png',
    benefits: ['Minimiza poros', 'Controla oleosidade'],
    texture: 'Kit',
  }),
  p('kit-5', 'Kit PDRN — Hidratação + Glow', Category.KITS, 'Sérum Pink Peptide + Capsule Cream + Máscara', 579, {
    kitPromo: true,
    description: 'Kit com Sérum Pink Peptide PDRN, creme com cápsulas e máscara PDRN.',
    image: '/kit-pdrn.png',
    benefits: ['Hidratação', 'Glow', 'Elasticidade'],
    texture: 'Kit',
  }),
  p('kit-4', 'Kit PDRN — Tratamento Glow', Category.KITS, 'Exosome Shot 2000 + Capsule Cream + Máscara', 649, {
    kitPromo: true,
    description: 'Kit glow com Collagen Exosome Shot 2000, creme com cápsulas e máscara PDRN.',
    image: '/kit-pdrn-glow.png',
    benefits: ['Glow intenso', 'Hidratação', 'Firmeza'],
    texture: 'Kit',
  }),

  // ========== 1. LIMPEZA FACIAL ==========
  // Ref.: StyleKorean/EU ~US$15–22 → mercado BR importado
  p('limp-01', 'Zero Foam Cleanser', Category.LIMPEZA, 'Espuma de limpeza para poros', 199, {
    image: '/zero-foam-cleanser.png',
  }),
  p('limp-02', 'Super Cica Exfoliating Cleansing Balm', Category.LIMPEZA, 'Balm demaquilante esfoliante com Cica', 239, {
    image: '/super-cica-cleansing-balm.png',
  }),
  p('limp-03', 'Red Foam Cleanser', Category.LIMPEZA, 'Espuma de limpeza linha Red', 199, {
    image: '/red-foam-cleanser.png',
  }),
  p('limp-04', 'Deep Vita C Cleansing Foam', Category.LIMPEZA, 'Espuma iluminadora com Vitamina C', 209, {
    image: '/deep-vita-c-cleansing-foam.png',
  }),
  p('limp-05', 'Collagen Cleansing Foam', Category.LIMPEZA, 'Espuma de limpeza com colágeno', 209, {
    image: '/collagen-cleansing-foam.png',
  }),
  p('limp-06', 'Triple Collagen Bubble Cleanser', Category.LIMPEZA, 'Cleanser em bolhas com triplo colágeno', 229, {
    image: '/triple-collagen-bubble-cleanser.png',
  }),

  // ========== 2. TONERS & TONER PADS ==========
  p('ton-02', 'Zero Pore Pad Mild', Category.TONERS, 'Versão suave para peles sensíveis', 259, {
    image: '/zero-pore-pad-mild.png',
  }),
  p('ton-03', 'PDRN Pink Peptide Toner', Category.TONERS, 'Toner com PDRN e peptídeos', 239, {
    image: '/pdrn-pink-peptide-toner.png',
  }),
  p('ton-04', 'Deep Vita C Pad', Category.TONERS, 'Pads iluminadores com Vitamina C', 289, {
    image: '/deep-vita-c-pad.png',
  }),
  p('ton-05', 'Red Succinic Acid Panthenol Pads', Category.TONERS, 'Pads com ácido succínico e pantenol', 259, {
    image: '/red-succinic-pads.png',
  }),
  p('ton-06', 'PDRN Pink Collagen Gel Toner Pad', Category.TONERS, 'Pads em gel com PDRN e colágeno', 279, {
    image: '/pdrn-pink-collagen-gel-toner-pad.png',
  }),

  // ========== 3. SÉRUMS & AMPOULES ==========
  // Ref.: StyleKorean list Exosome 2000 ~$35 / 7500 ~$39; Ulta PDRN ~$21
  p('ser-01', 'Zero Exosome Shot', Category.SERUNS, 'Shot concentrado com exossomas', 309, {
    image: '/zero-exosome-shot.png',
  }),
  p('ser-03', 'Collagen Glow Booster Serum', Category.SERUNS, 'Sérum booster de colágeno e glow', 309, {
    image: '/collagen-glow-booster-serum.png',
  }),
  p('ser-04', 'Deep Vita C Ampoule', Category.SERUNS, 'Ampola concentrada de Vitamina C', 259, {
    image: '/deep-vita-c-ampoule.png',
  }),
  p('ser-05', 'One Day Exosome Shot 7500', Category.SERUNS, 'Shot de alta potência com exossomas', 429, {
    image: '/exosome-shot-7500.png',
  }),
  p('ser-06', 'One Day Exosome Shot 2000', Category.SERUNS, 'Shot diário com Lacto Exosome', 389, {
    image: '/exosome-shot-2000.png',
  }),

  // ========== 4. HIDRATANTES ==========
  // Triple Collagen Cream StyleKorean list ~$43; Red Cream ~$35; PDRN Capsule BR ~R$279
  p('hid-03', 'PDRN Pink Collagen Capsule Cream', Category.HIDRATANTES, 'Creme com cápsulas de colágeno e PDRN', 279, {
    image: '/pdrn-pink-collagen-capsule-cream.png',
  }),
  p('hid-04', 'Triple Collagen Cream', Category.HIDRATANTES, 'Creme com triplo complexo de colágeno', 469, {
    image: '/triple-collagen-cream.png',
  }),
  p('hid-05', 'Hyaluronic Moisturizing Cream', Category.HIDRATANTES, 'Hidratante com ácido hialurônico', 289, {
    image: '/hyaluronic-moisturizing-cream.png',
  }),
  p('hid-06', 'Red Cream', Category.HIDRATANTES, 'Creme reparador da linha Red', 389, {
    image: '/red-cream.png',
  }),

  // ========== 5. MÁSCARAS ==========
  p('mas-01', 'Super Cica Daily Quick Mask', Category.MASCARAS, 'Máscara diária calmante com Cica', 199, {
    image: '/super-cica-daily-quick-mask.png',
  }),
  p('mas-02', 'PDRN Pink Collagen Gel Mask', Category.MASCARAS, 'Máscara gel com PDRN e colágeno', 249, {
    image: '/pdrn-pink-collagen-gel-mask.png',
  }),
  p('mas-03', 'PDRN Pink Caffeine Night Wrapping Mask', Category.MASCARAS, 'Máscara noturna wrapping com cafeína', 269, {
    image: '/pdrn-pink-caffeine-night-wrapping-mask.png',
  }),
  p('mas-04', 'Kojic Acid Gel Mask', Category.MASCARAS, 'Máscara gel com ácido kójico', 219, {
    image: '/kojic-acid-gel-mask.png',
  }),
  p('mas-05', 'Collagen Lifting Mask', Category.MASCARAS, 'Máscara lifting com colágeno', 239, {
    image: '/collagen-lifting-mask.png',
  }),
  p('mas-06', 'Deep Vita C Brightening Mask', Category.MASCARAS, 'Máscara clareadora com Vitamina C', 229, {
    image: '/deep-vita-c-brightening-mask.png',
  }),

  // ========== 6. ÁREA DOS OLHOS ==========
  p('olho-01', 'PDRN Caffeine Collagen Eye Patch', Category.OLHOS, 'Patches com PDRN, cafeína e colágeno', 249, {
    image: '/pdrn-caffeine-collagen-eye-patch.png',
  }),
  p('olho-02', 'Deep Reviving Peptide Eye Cream', Category.OLHOS, 'Creme de olhos com peptídeos', 309, {
    image: '/deep-reviving-peptide-eye-cream.png',
  }),
  p('olho-03', 'Collagen Firming Eye Cream', Category.OLHOS, 'Creme firmador para o contorno', 289, {
    image: '/collagen-firming-eye-cream.png',
  }),
  p('olho-04', 'PDRN Eye Serum', Category.OLHOS, 'Sérum para área dos olhos com PDRN', 259, {
    image: '/pdrn-eye-serum.png',
  }),
  p('olho-05', 'Hydrogel Collagen Eye Patch', Category.OLHOS, 'Patches hydrogel com colágeno', 199, {
    image: '/hydrogel-collagen-eye-patch.png',
  }),
  p('olho-06', 'Brightening Eye Patch', Category.OLHOS, 'Patches iluminadores para o olhar', 199, {
    image: '/brightening-eye-patch.png',
  }),

  // ========== 7. CUIDADOS CORPORAIS ==========
  // StyleKorean: Red Body Wash list ~$34; Peeling Shot ~$29; Deodorant ~$23 (InStyle)
  p('corp-01', 'Red Body Wash', Category.CORPORAL, 'Sabonete corporal linha Red', 369, {
    image: '/red-body-wash.png',
  }),
  p('corp-02', 'Red Clear Capsule Body Lotion', Category.CORPORAL, 'Loção corporal com cápsulas', 319, {
    image: '/red-clear-capsule-body-lotion.png',
  }),
  p('corp-03', 'Red Body Peeling Shot Cleanser', Category.CORPORAL, 'Peeling corporal concentrado', 319, {
    image: '/red-body-peeling-shot.png',
  }),
  p('corp-04', 'Kojic Acid Brightening Deodorant', Category.CORPORAL, 'Desodorante clareador com ácido kójico', 249, {
    image: '/kojic-acid-brightening-deodorant.png',
  }),
  p('corp-05', 'Kojic Acid Body Lotion', Category.CORPORAL, 'Loção corporal com ácido kójico', 289, {
    image: '/kojic-acid-body-lotion.png',
  }),
  p('corp-06', 'Body Trouble Spray', Category.CORPORAL, 'Spray corporal para peles problemáticas', 239, {
    image: '/body-trouble-spray.png',
  }),

  // ========== 8. PROTEÇÃO SOLAR ==========
  p('sun-01', 'No Cast Just Glow Collagen Sunscreen', Category.PROTETOR, 'Protetor com colágeno e glow sem cast', 259, {
    image: '/no-cast-just-glow-sunscreen.png',
  }),
  p('sun-02', 'Deep Vita C Sun Cream', Category.PROTETOR, 'Protetor solar com Vitamina C', 259, {
    image: '/deep-vita-c-sun-cream.png',
  }),
  p('sun-03', 'Collagen Sun Essence', Category.PROTETOR, 'Essência solar com colágeno', 249, {
    image: '/collagen-sun-essence.png',
  }),
  p('sun-04', 'Zero Pore Sun Cream', Category.PROTETOR, 'Protetor solar para poros', 259, {
    image: '/zero-pore-sun-cream.png',
  }),
  p('sun-05', 'Cica Daily Sun Cream', Category.PROTETOR, 'Protetor diário com Cica', 249, {
    image: '/cica-daily-sun-cream.png',
  }),
  p('sun-06', 'Tone Up UV Sunscreen', Category.PROTETOR, 'Protetor com efeito tone-up', 239, {
    image: '/tone-up-uv-sunscreen.png',
  }),
];
