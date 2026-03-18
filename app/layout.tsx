import './globals.css';
import { Inter, Caveat } from 'next/font/google';
import { CartProvider } from '../context/CartContext';
import Navbar from '../components/Navbar';
import CartDrawer from '../components/CartDrawer'; 

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat', weight: ['400', '700'] });

export const metadata = {
  title: 'Inner Home Candles',
  description: 'Velas artesanais para a sua casa.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body className={`${inter.variable} ${caveat.variable} font-sans bg-gradient-to-br from-[#f3eee8] to-[#e1d6c8] text-[#4a4641] min-h-screen flex flex-col`}>
        <CartProvider>
          <Navbar />
          <div className="flex-1 w-full">
            {children}
          </div>
          <CartDrawer /> {}
        </CartProvider>
      </body>
    </html>
  );
}