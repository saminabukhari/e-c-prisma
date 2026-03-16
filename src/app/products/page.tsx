import prisma from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";

// Agar Prisma type ka masla abhi bhi hai, to manually define karein
interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export default async function ProductsPage() {
  // Database se saare products fetch karein
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  }) as Product[];

  return (
    <main className="bg-black min-h-screen text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto p-10">
        <header className="mb-12">
          <h1 className="text-5xl font-serif text-yellow-500 italic">Our Collection</h1>
          <p className="text-zinc-400 mt-2">Premium Home Electric Products</p>
        </header>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-zinc-800 rounded-3xl">
            <p className="text-zinc-500 text-xl">No products available yet.</p>
          </div>
        )}
      </div>
    </main>
  );
}