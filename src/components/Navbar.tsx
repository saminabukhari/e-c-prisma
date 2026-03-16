import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-black text-white py-4 px-8 flex justify-between items-center sticky top-0 z-50 shadow-2xl border-b border-yellow-600/20">
      <div className="text-2xl font-serif font-bold tracking-widest text-yellow-500">
        ELECTRIC<span className="text-white">PREMIUM</span>
      </div>
      <div className="space-x-8 text-sm uppercase tracking-tight">
        <Link href="/" className="hover:text-yellow-500 transition">Home</Link>
        <Link href="/products" className="hover:text-yellow-500 transition">Shop</Link>
        <Link href="/contact" className="hover:text-yellow-500 transition">CONTACT</Link>
        <Link href="/admin/dashboard" className="bg-yellow-600 px-4 py-2 rounded text-black font-bold">Admin</Link>
      </div>
    </nav>
  );
}