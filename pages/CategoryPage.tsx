
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/mockProducts';
import ProductCard from '../components/ProductCard';
import { Product, Category } from '../types';
import { Filter, SlidersHorizontal, ChevronLeft } from 'lucide-react';
import { categoryDescriptions } from './Home';

const CategoryPage: React.FC = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [displayName, setDisplayName] = useState('');

  // Função auxiliar para normalização de acentos
  const normalize = (str: string) => 
    str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  useEffect(() => {
    if (!categoryName) {
      setFilteredProducts(products);
      setDisplayName('TODOS OS PRODUTOS');
      return;
    }

    // Normaliza o nome da categoria vindo da URL (remove hífens e acentos)
    const rawTarget = categoryName.replace(/-/g, ' ');
    const normalizedTarget = normalize(rawTarget);
    
    let result: Product[] = [];
    let formattedName = rawTarget.toUpperCase();

    // 1. Lógica de mapeamento para itens específicos do menu de navegação
    if (normalizedTarget === 'kits') {
      result = products.filter(p => p.category === Category.KITS);
    } else if (normalizedTarget.includes('serum') || normalizedTarget.includes('ampoule')) {
      result = products.filter(p => p.category === Category.SERUNS);
    } else if (normalizedTarget.includes('limpeza')) {
      result = products.filter(p => p.category === Category.LIMPEZA);
    } else if (normalizedTarget.includes('toner')) {
      result = products.filter(p => p.category === Category.TONERS);
    } else if (normalizedTarget.includes('hidrat')) {
      result = products.filter(p => p.category === Category.HIDRATANTES);
    } else if (normalizedTarget.includes('mascara') || normalizedTarget.includes('máscara')) {
      result = products.filter(p => p.category === Category.MASCARAS);
    } else if (normalizedTarget.includes('olho')) {
      result = products.filter(p => p.category === Category.OLHOS);
    } else if (normalizedTarget.includes('corporal') || normalizedTarget.includes('corpo')) {
      result = products.filter(p => p.category === Category.CORPORAL);
    } else if (normalizedTarget.includes('protetor') || normalizedTarget.includes('solar')) {
      result = products.filter(p => p.category === Category.PROTETOR);
    }
    // 2. Filtro genérico por nome da categoria
    else {
      result = products.filter(p => normalize(p.category) === normalizedTarget);
      
      if (result.length === 0) {
        result = products.filter(p => normalize(p.name).includes(normalizedTarget));
      }
    }

    setFilteredProducts(result);
    setDisplayName(formattedName);
    window.scrollTo(0, 0);
  }, [categoryName]);

  // Busca descrição normalizada para o cabeçalho
  const getCategoryDescription = () => {
    if (!categoryName) return '';
    const normName = normalize(categoryName.replace(/-/g, ' '));
    const key = Object.keys(categoryDescriptions).find(k => normalize(k) === normName);
    return key ? categoryDescriptions[key] : '';
  };

  const currentDescription = getCategoryDescription() || 
    `Conheça a gama completa de cuidados de ${displayName.toLowerCase()}, desenvolvida para oferecer máxima eficácia e tolerância dermatológica.`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Navegação Superior */}
      <nav className="flex items-center mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 font-bold text-[10px] tracking-widest uppercase hover:text-[#AD1457] transition-colors"
        >
          <ChevronLeft size={16} /> Voltar
        </button>
      </nav>

      <div className="mb-12">
        <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 uppercase tracking-tighter">
          {displayName}
        </h1>
        <div className="h-1.5 w-16 md:w-24 bg-[#AD1457] mb-6"></div>
        <p className="text-sm md:text-lg text-gray-600 max-w-3xl font-medium leading-relaxed">
          {currentDescription} Aproveite nossas <span className="text-[#AD1457] font-black underline decoration-[#E91E63]">ofertas imperdíveis</span>.
        </p>
      </div>

      <div className="flex items-center justify-between border-y border-gray-100 py-4 md:py-6 mb-12 gap-4">
        <div className="flex items-center gap-4 md:gap-6">
          <button className="flex items-center gap-2 text-[10px] md:text-sm font-black text-gray-900 uppercase tracking-widest group">
            <Filter size={16} className="text-[#E91E63] md:w-5 md:h-5" /> FILTRAR
          </button>
          <button className="flex items-center gap-2 text-[10px] md:text-sm font-black text-gray-900 uppercase tracking-widest group">
            <SlidersHorizontal size={16} className="text-[#E91E63] md:w-5 md:h-5" /> ORDENAR
          </button>
        </div>
        <div className="text-[10px] md:text-sm font-bold text-gray-400">
          {filteredProducts.length} itens
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-10 md:gap-y-12 animate-in fade-in duration-500">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="min-h-[40vh] flex flex-col items-center justify-center bg-gray-50 rounded-sm text-center p-8">
          <p className="text-gray-400 font-bold mb-6 uppercase tracking-widest">Nenhum produto disponível nesta categoria no momento.</p>
          <button onClick={() => window.history.back()} className="bg-[#AD1457] text-white px-8 py-3 font-black uppercase tracking-widest rounded-sm">
            Voltar
          </button>
        </div>
      )}

      <div className="mt-20 md:mt-24 p-8 md:p-12 bg-[#FFF0F3]/20 rounded-sm">
         <h2 className="text-xl md:text-2xl font-black text-[#AD1457] mb-6 uppercase tracking-wider">A CIÊNCIA POR TRÁS DE {displayName}</h2>
         <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium mb-4">
            Cada formulação medicube é desenvolvida com foco em resultados reais — ativos como PDRN, colágeno, exossomas e Vitamina C em texturas pensadas para o dia a dia.
         </p>
      </div>
    </div>
  );
};

export default CategoryPage;
