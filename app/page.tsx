'use client';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import Link from 'next/link'; // <-- Foi esta a linha que me esqueci de lhe dar!

export default function Home() {
  const { addToCart } = useCart();

  return (
    <main className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 flex flex-col md:flex-row gap-12">
      
      {/* BARRA LATERAL (Filtros) */}
      <aside className="w-full md:w-64 flex-shrink-0 mt-8">
        <div className="sticky top-40">
          <div className="mb-10">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#4a4641] mb-5 border-b border-[#d8cec1] pb-2">Categorias</h3>
            <ul className="space-y-3">
              <li className="text-sm text-[#4a4641] font-medium cursor-pointer">Velas Aromáticas</li>
              <li className="text-sm text-[#7a7369] hover:text-[#4a4641] cursor-pointer transition">Difusores</li>
              <li className="text-sm text-[#7a7369] hover:text-[#4a4641] cursor-pointer transition">Acessórios</li>
            </ul>
          </div>

          <div className="mb-10">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#4a4641] mb-5 border-b border-[#d8cec1] pb-2">Família Olfativa</h3>
            <ul className="space-y-3">
              <li className="text-sm text-[#7a7369] hover:text-[#4a4641] cursor-pointer transition">Cítrica</li>
              <li className="text-sm text-[#7a7369] hover:text-[#4a4641] cursor-pointer transition">Doce & Gourmand</li>
              <li className="text-sm text-[#7a7369] hover:text-[#4a4641] cursor-pointer transition">Floral</li>
              <li className="text-sm text-[#7a7369] hover:text-[#4a4641] cursor-pointer transition">Amadeirada</li>
            </ul>
          </div>
        </div>
      </aside>

      {/* ÁREA DE PRODUTOS */}
      <section className="flex-1">
        
        {/* Breadcrumbs (Caminho da página) */}
        <div className="text-xs text-[#7a7369] mb-8 font-medium">
          Início <span className="mx-2">/</span> Lifestyle <span className="mx-2">/</span> Produtos para Casa <span className="mx-2">/</span> <span className="text-[#4a4641]">Velas Aromáticas</span>
        </div>

        <div className="flex justify-between items-end mb-10">
          <h1 className="text-3xl font-bold text-[#4a4641]">Velas Aromáticas</h1>
          <span className="text-sm text-[#7a7369]">{products.length} produtos</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col">
              
              {/* O Link envolve a imagem e o texto */}
              <Link href={`/produto/${product.id}`} className="block flex-1 cursor-pointer">
                <div className="bg-[#e9e1d5] aspect-[4/5] rounded-md overflow-hidden relative mb-4 flex items-center justify-center transition shadow-sm group-hover:shadow-md border border-[#dfd5c7]">
                  <span className="text-xs text-[#9d9285] uppercase tracking-widest text-center px-4">
                    Foto<br/>{product.name}
                  </span>
                </div>
                
                <div className="text-center mb-4">
                  <h2 className="font-bold text-[#4a4641] text-base mb-1 group-hover:text-[#967d69] transition">{product.name}</h2>
                  <p className="text-[#7a7369] text-xs italic mb-2">{product.description}</p>
                  <p className="text-[#4a4641] font-medium">€{product.price.toFixed(2)}</p>
                </div>
              </Link>

              {/* Botão Adicionar */}
              <button 
                onClick={() => addToCart(product)}
                className="w-full py-2.5 px-4 bg-transparent border border-[#4a4641] text-[#4a4641] rounded-sm hover:bg-[#4a4641] hover:text-[#f3eee8] transition-all duration-300 uppercase text-[10px] font-bold tracking-[0.2em]"
              >
                Adicionar
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}