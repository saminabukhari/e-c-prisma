import Image from "next/image";
import prisma from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard"; // Isko import zaroor karein
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  createdAt: Date;
}

export default async function HomePage() {
  // Database se products fetch karein
  const products: Product[] = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto p-10">
        <h1 className="text-4xl font-serif mb-10 border-l-4 border-yellow-500 pl-4">
          Premium Electric Collection
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products && products.length > 0 ? (
            products.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))
          ) : (
            <p className="text-zinc-500">No products found. Please add from Admin.</p>
          )}
        </div>
      </div>
    </main>
  );
}