"use client";
import Image from "next/image";

// Yeh interface yahan hona lazmi hai
interface ProductType {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export default function ProductCard({ product }: { product: ProductType }) {
  const handleWhatsAppOrder = () => {
    const phoneNumber = "923001234567"; // Apna number likhein
    const message = `Assalam-o-Alaikum, I want to order: ${product.name} (Price: $${product.price})`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl group hover:border-yellow-500/50 transition-all">
      <div className="relative w-full h-72 mb-5 overflow-hidden rounded-xl">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <h2 className="text-xl font-semibold text-white">{product.name}</h2>
      <p className="text-yellow-500 font-bold text-xl mt-2">${product.price}</p>
      <button onClick={handleWhatsAppOrder} className="w-full mt-4 bg-yellow-600 py-3 rounded-xl text-black font-bold">
        Order via WhatsApp
      </button>
    </div>
  );
}