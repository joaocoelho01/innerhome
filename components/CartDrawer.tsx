'use client';
import { useCart } from '../context/CartContext';
import Link from 'next/link';

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart } = useCart();
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isCartOpen) return null;

  return (
    <>
      {/* Fundo escuro atrás da gaveta */}
      <div className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm transition-opacity" onClick={closeCart}></div>
      
      {/* A Gaveta em si */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-[#fdfcfb] shadow-2xl z-[70] flex flex-col transform transition-transform duration-300">
        
        {/* Cabeçalho da Gaveta */}
        <div className="p-6 border-b border-[#d8cec1] flex justify-between items-center bg-[#f3eee8]">
          <h2 className="text-lg font-bold text-[#4a4641] uppercase tracking-widest">O Seu Carrinho</h2>
          <button onClick={closeCart} className="text-[#4a4641] hover:text-[#967d69] transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        {/* Lista de Produtos Adicionados */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {cart.length === 0 ? (
            <p className="text-[#7a7369] text-center mt-10 text-sm">O carrinho está vazio.</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 border-b border-[#f0eee9] pb-4 last:border-0">
                <div className="w-20 h-24 bg-[#e9e1d5] rounded border border-[#dfd5c7] flex items-center justify-center flex-shrink-0">
                   <span className="text-[8px] text-[#9d9285] uppercase">Foto</span>
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h3 className="font-bold text-[#4a4641] text-sm">{item.name}</h3>
                    <p className="text-[#7a7369] text-xs mt-1">Quantidade: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-[#4a4641]">€{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Rodapé da Gaveta (Total e Botões) */}
        <div className="p-6 border-t border-[#d8cec1] bg-white">
          <div className="flex justify-between items-center mb-6">
            <span className="uppercase tracking-widest text-[#7a7369] text-sm">Total</span>
            <span className="text-2xl font-bold text-[#4a4641]">€{total.toFixed(2)}</span>
          </div>
          <Link href="/carrinho" onClick={closeCart} className="block w-full text-center py-3 px-4 mb-3 bg-transparent border border-[#4a4641] text-[#4a4641] rounded-sm hover:bg-[#4a4641] hover:text-[#f3eee8] transition-all uppercase text-xs font-bold tracking-[0.2em]">
            Ver Carrinho Completo
          </Link>
          <button className="w-full py-3 px-4 bg-[#4a4641] text-[#f3eee8] rounded-sm hover:bg-[#967d69] transition-all uppercase text-xs font-bold tracking-[0.2em]">
            Finalizar Compra
          </button>
        </div>
      </div>
    </>
  );
}