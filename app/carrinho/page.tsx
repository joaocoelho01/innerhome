'use client';
import { useCart } from '../../context/CartContext';
import Link from 'next/link';

export default function Carrinho() {
  const { cart } = useCart();
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <main className="max-w-[1000px] mx-auto px-4 sm:px-8 py-12">
      <h1 className="text-2xl font-light tracking-[0.05em] text-[#4a4641] mb-8 border-b border-[#e2ddd5] pb-4">
        O Seu Carrinho
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white border border-[#e2ddd5] rounded-md">
          <p className="text-[#8e887f] mb-6">O seu carrinho está vazio.</p>
          <Link href="/" className="px-8 py-3 bg-[#4a4641] text-white rounded-sm hover:bg-[#a39a92] transition-colors uppercase text-xs font-bold tracking-[0.2em]">
            Continuar a Comprar
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center bg-white p-6 border border-[#e2ddd5] rounded-md">
              <div className="flex items-center gap-6">
                <div className="w-16 h-20 bg-[#f0eee9] rounded flex items-center justify-center">
                   <span className="text-[10px] text-[#a39a92] uppercase">Foto</span>
                </div>
                <div>
                  <h2 className="font-bold text-[#4a4641]">{item.name}</h2>
                  <p className="text-[#8e887f] text-sm mt-1">Quantidade: {item.quantity}</p>
                </div>
              </div>
              <p className="text-[#4a4641] font-bold text-lg">€{(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
          
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-[#e2ddd5]">
            <span className="text-lg uppercase tracking-widest text-[#4a4641] font-light">Total</span>
            <span className="text-3xl font-bold text-[#4a4641]">€{total.toFixed(2)}</span>
          </div>

          <div className="flex justify-end mt-8">
            <button className="py-4 px-12 bg-[#4a4641] text-white rounded-sm hover:bg-[#a39a92] transition-colors uppercase text-xs font-bold tracking-[0.2em]">
              Finalizar Compra
            </button>
          </div>
        </div>
      )}
    </main>
  );
}