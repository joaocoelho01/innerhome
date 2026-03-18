'use client';
import { useParams } from 'next/navigation';
import { products } from '../../../data/products';
import { useCart } from '../../../context/CartContext';
import { useState } from 'react';
import Link from 'next/link';

export default function Produto() {
  const params = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  // Encontra o produto correto pelo ID
  const product = products.find(p => p.id === Number(params.id));

  if (!product) return <div className="p-20 text-center text-xl text-[#4a4641]">Produto não encontrado</div>;

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-[#7a7369] mb-12 font-medium">
        <Link href="/" className="hover:text-[#4a4641] transition">Início</Link> <span className="mx-2">/</span> 
        <Link href="/" className="hover:text-[#4a4641] transition">Velas Aromáticas</Link> <span className="mx-2">/</span> 
        <span className="text-[#4a4641]">{product.name}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
        
        {/* ESQUERDA: Imagem em destaque */}
        <div className="w-full md:w-1/2">
          <div className="bg-[#e9e1d5] aspect-square rounded-sm border border-[#dfd5c7] flex items-center justify-center shadow-md">
            <span className="text-sm text-[#9d9285] uppercase tracking-[0.2em] text-center px-4">
              Foto em Alta Resolução<br/>{product.name}
            </span>
          </div>
        </div>

        {/* DIREITA: Detalhes, Seletor e Botão (Estilo Druni) */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <h2 className="text-xs font-bold tracking-[0.2em] text-[#967d69] uppercase mb-2">Inner Home Candles</h2>
          <h1 className="text-4xl font-bold text-[#4a4641] mb-4">{product.name}</h1>
          <p className="text-2xl font-medium text-[#4a4641] mb-8">€{product.price.toFixed(2)}</p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 border-y border-[#d8cec1] py-8">
            
            {/* Seletor de Quantidade (+ e -) */}
            <div className="flex items-center border border-[#4a4641] rounded-sm bg-transparent w-full sm:w-auto h-[50px]">
               <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-5 h-full text-[#4a4641] hover:bg-[#e1d6c8] transition text-lg">-</button>
               <span className="px-4 text-[#4a4641] font-bold min-w-[3rem] text-center">{quantity}</span>
               <button onClick={() => setQuantity(quantity + 1)} className="px-5 h-full text-[#4a4641] hover:bg-[#e1d6c8] transition text-lg">+</button>
            </div>

            {/* Botão Principal de Adicionar */}
            <button 
              onClick={() => addToCart(product, quantity)}
              className="w-full h-[50px] bg-[#4a4641] text-[#f3eee8] rounded-sm hover:bg-[#967d69] transition-all uppercase text-xs font-bold tracking-[0.2em] flex items-center justify-center gap-3 shadow-md"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              Adicionar ao Carrinho
            </button>
          </div>

          {/* Área de Descrição Completa */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.1em] text-[#4a4641] uppercase mb-4">Descrição do Produto</h3>
            <p className="text-[#7a7369] text-sm leading-relaxed mb-6">
              A vela <strong>{product.name}</strong> traz até si a essência única e envolvente de {product.description.toLowerCase()}. 
              Produzida de forma totalmente artesanal em Portugal, esta vela foi criada para transformar o ambiente da sua casa num refúgio de tranquilidade e conforto estético.
            </p>
            <ul className="text-sm text-[#7a7369] space-y-3 list-none">
              <li className="flex items-center gap-2"><span className="text-[#967d69]">✦</span> Cera de soja 100% natural</li>
              <li className="flex items-center gap-2"><span className="text-[#967d69]">✦</span> Pavio de algodão ecológico livre de toxinas</li>
              <li className="flex items-center gap-2"><span className="text-[#967d69]">✦</span> Duração de queima aproximada: 45 horas</li>
              <li className="flex items-center gap-2"><span className="text-[#967d69]">✦</span> Vertida à mão com máxima atenção ao detalhe</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}