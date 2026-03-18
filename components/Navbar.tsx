'use client';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="bg-[#fdfcfb] border-b border-[#d8cec1] sticky top-0 z-50">
      {/* LINHA SUPERIOR: Logo, Pesquisa e Ícones */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* 1. Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="font-caveat text-4xl md:text-5xl font-bold text-[#4a4641]">
            inner home
          </Link>
        </div>

        {/* 2. Barra de Pesquisa */}
        <div className="flex-1 w-full max-w-2xl">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              {/* Ícone de Lupa */}
              <svg className="h-4 w-4 text-[#8e887f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input 
              type="text" 
              placeholder="Pesquise toda a loja aqui..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#e2ddd5] rounded-full text-sm text-[#4a4641] focus:outline-none focus:border-[#4a4641] transition-colors"
            />
          </div>
        </div>

        {/* 3. Botões e Ícones da Direita */}
        <div className="flex items-center gap-6 flex-shrink-0">
          <button className="hidden lg:block px-4 py-2 border border-[#4a4641] text-[#4a4641] text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#4a4641] hover:text-white transition">
            Promoções
          </button>
          
          <div className="flex items-center gap-5 text-[#4a4641]">
            {/* Ícone Perfil */}
            <Link href="/login" className="hover:text-[#a39a92] transition">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>
            
            {/* Ícone Favoritos */}
            <button className="hover:text-[#a39a92] transition">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Ícone Carrinho (Saco) - AGORA ABRE A GAVETA */}
            <button onClick={() => useCart().openCart()} className="relative hover:text-[#a39a92] transition flex items-center cursor-pointer">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-[#967d69] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* LINHA INFERIOR: Menu de Categorias */}
      <div className="border-t border-[#f0eee9] hidden md:block">
        <ul className="max-w-[1400px] mx-auto px-8 flex justify-center gap-8 py-3">
          {['MARCAS', 'VELAS', 'DIFUSORES', 'ACESSÓRIOS', 'CASA', 'ECOLÓGICO', 'COFFRETS'].map((item) => (
            <li key={item}>
              <Link href="#" className="text-[11px] font-bold tracking-[0.15em] text-[#4a4641] hover:text-[#967d69] transition">
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}