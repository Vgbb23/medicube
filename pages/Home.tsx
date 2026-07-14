import React, { useMemo } from 'react';
import { products } from '../data/mockProducts';
import ProductCard from '../components/ProductCard';
import { Category } from '../types';
import { ArrowRight, ShieldCheck, FlaskConical, Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';

export const categoryDescriptions: Record<string, string> = {
  [Category.LIMPEZA]: 'Limpeza facial medicube para remover impurezas, maquiagem e excesso de oleosidade, preparando a pele para a rotina.',
  [Category.TONERS]: 'Toners e pads tonificantes para equilibrar o pH, limpar poros e potencializar a absorção dos próximos passos.',
  [Category.SERUNS]: 'Séruns e ampolas concentradas com ativos como PDRN, exossomas, peptídeos e Vitamina C para resultados visíveis.',
  [Category.HIDRATANTES]: 'Cremes e jelly creams que hidratam, firmam e devolvem glow — inclusive as fórmulas icônicas com colágeno e cápsulas.',
  [Category.MASCARAS]: 'Máscaras de tratamento rápido ou noturno para acalmar, iluminar, hidratar e envolver a pele.',
  [Category.OLHOS]: 'Cuidados específicos para o contorno dos olhos: patches, séruns e cremes com PDRN, cafeína e colágeno.',
  [Category.CORPORAL]: 'Linha corporal Red e ácido kójico para limpeza, clareamento e cuidado da pele do corpo.',
  [Category.PROTETOR]: 'Proteção solar diária com texturas leves, glow e ativos como colágeno, Cica e Vitamina C.',
  [Category.KITS]: 'Kits promocionais medicube que combinam os protocolos mais pedidos em packs com desconto.',
};

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-center gap-4 my-8 md:my-14">
    <div className="flex-1 h-0.5 bg-[#AD1457] opacity-80"></div>
    <h2 className="text-[22px] md:text-[32px] font-normal text-[#AD1457] tracking-tight whitespace-nowrap px-4">
      {children}
    </h2>
    <div className="flex-1 h-0.5 bg-[#AD1457] opacity-80"></div>
  </div>
);

const Home: React.FC = () => {
  const bestSellers = useMemo(() => {
    const selectedIds = ['hb5-6', 'red-ret-b3', 'vitc12-serum', 'mela-serum-anti'];
    return products.filter(p => selectedIds.includes(p.id)).slice(0, 4);
  }, []);

  const promoKits = useMemo(() => {
    return products.filter(p => p.category === Category.KITS).slice(0, 4);
  }, []);

  const lastUnits = useMemo(() => {
    return products.filter(p => p.category === Category.SERUNS).slice(0, 4);
  }, []);

  const allCategories = [
    Category.LIMPEZA,
    Category.TONERS,
    Category.SERUNS,
    Category.HIDRATANTES,
    Category.MASCARAS,
    Category.OLHOS,
    Category.CORPORAL,
    Category.PROTETOR,
  ];

  return (
    <div className="pb-32 bg-white">
      {/* Banner Principal */}
      <section className="relative w-full mb-4 md:mb-12 overflow-hidden bg-white">
        <div className="w-full max-w-[2560px] mx-auto">
          <img
            src="/banner-medicube.png"
            alt="medicube — Korean Beauty Shop"
            className="w-full h-auto block banner-high-res"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* Diferenciais Clínicos */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 mb-12">
        <div className="grid grid-cols-3 gap-4 md:gap-12 py-4 md:py-10 border-b border-gray-50">
          {[
            { icon: ShieldCheck, title: 'RESULTADOS REAIS', desc: 'Fórmulas desenvolvidas para eficácia visível.' },
            { icon: FlaskConical, title: 'TECNOLOGIA', desc: 'Ativos como PDRN, exossomas e colágeno.' },
            { icon: Droplets, title: 'K-BEAUTY', desc: 'Skincare coreano com texturas inovadoras.' }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-12 h-12 md:w-20 md:h-20 bg-[#FFF0F3] text-[#E91E63] rounded-full flex items-center justify-center mb-4 md:mb-6">
                <item.icon size={24} className="md:w-10 md:h-10" />
              </div>
              <h4 className="text-[10px] md:text-[14px] font-bold text-[#AD1457] uppercase tracking-widest mb-2">
                {item.title}
              </h4>
              <p className="text-[9px] md:text-[12px] text-gray-500 font-medium leading-tight max-w-[150px] mx-auto">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 1. OS MAIS VENDIDOS */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 mb-16">
        <SectionTitle>Os Mais Vendidos</SectionTitle>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {bestSellers.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 2. IMAGENS (Banner Campanha 1-3) */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <img src="/campaign-collagen-swirl.png" alt="Mistura & Brilho — Duo Colágeno Swirl" className="w-full h-auto rounded-sm cursor-pointer hover:opacity-90 transition-opacity" />
          <img src="/campaign-leite-glazed.png" alt="Hidrate & Envolva — Duo Leite Glazed" className="w-full h-auto rounded-sm cursor-pointer hover:opacity-90 transition-opacity" />
          <img src="/campaign-pdrn-serum.png" alt="medicube PDRN Pink Peptide Serum" className="w-full h-auto rounded-sm cursor-pointer hover:opacity-90 transition-opacity" />
        </div>
      </section>

      {/* 3. KITS EM PROMOÇÃO */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 mb-16">
        <SectionTitle>Kits em Promoção</SectionTitle>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {promoKits.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. BANNER FULL WIDTH */}
      <section className="relative w-full mb-16 overflow-hidden bg-white">
        <div className="w-full max-w-[2560px] mx-auto">
          <img src="/banner-medicube-blue.png" alt="medicube — campanha" className="w-full h-auto block banner-high-res" />
        </div>
      </section>

      {/* 5. ÚLTIMAS UNIDADES */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 mb-16">
        <SectionTitle>Últimas Unidades</SectionTitle>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {lastUnits.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. BANNER FULL WIDTH */}
      <section className="relative w-full mb-16 overflow-hidden bg-white">
        <div className="w-full max-w-[2560px] mx-auto">
          <img src="/banner-medicube-collagen.png" alt="medicube — Collagen Night Wrap & Jelly Cream" className="w-full h-auto block banner-high-res" />
        </div>
      </section>

      {/* 7. LINHAS ESPECIALISTAS */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mb-4 text-center">
         <SectionTitle>Nossas Linhas Especialistas</SectionTitle>
      </div>

      {allCategories.map((cat) => {
        const catProducts = products.filter(p => p.category === cat);
        
        if (catProducts.length === 0) return null;

        return (
          <section key={cat} className="py-12 border-t border-gray-50 scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 lg:px-8">
              <div className="mb-8">
                <div className="max-w-4xl">
                  <h2 className="text-3xl md:text-5xl font-black text-[#AD1457] uppercase tracking-tighter mb-4">{cat}</h2>
                  <p className="text-gray-600 font-medium text-sm md:text-base leading-relaxed mb-6">{categoryDescriptions[cat]}</p>
                </div>
                <Link 
                  to={`/category/${cat.replace(/\s+/g, '-')}`} 
                  className="inline-flex items-center gap-3 bg-[#AD1457] text-white px-10 py-4 font-black text-[12px] uppercase tracking-widest hover:bg-[#E91E63] transition-all rounded-sm shadow-xl"
                >
                  EXPLORAR LINHA {cat.toUpperCase()} <ArrowRight size={18} />
                </Link>
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
                {catProducts.slice(0, 4).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default Home;
