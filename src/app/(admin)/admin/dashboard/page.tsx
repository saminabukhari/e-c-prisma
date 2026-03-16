"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        alert("Product Added Successfully!");
        router.push("/products"); // Direct shop page par bhej dega
        router.refresh();
      } else {
        alert("Something went wrong!");
      }
    } catch (err) {
      alert("Error adding product");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-10 bg-zinc-950 min-h-screen text-white">
      <h1 className="text-4xl font-serif mb-10 text-yellow-500">Admin Inventory</h1>
      
      <form onSubmit={handleSubmit} className="max-w-lg space-y-6 bg-zinc-900 p-8 rounded-2xl border border-zinc-800 shadow-2xl">
        <div>
          <label className="block text-sm text-zinc-400 mb-2">Product Name</label>
          <input name="name" placeholder="e.g. Hair Dryer" required
            className="w-full p-3 bg-black border border-zinc-700 rounded-lg focus:border-yellow-500 outline-none transition" />
        </div>

        <div>
          <label className="block text-sm text-zinc-400 mb-2">Price ($)</label>
          <input name="price" type="number" step="0.01" placeholder="99.99" required
            className="w-full p-3 bg-black border border-zinc-700 rounded-lg focus:border-yellow-500 outline-none transition" />
        </div>

        <div>
          <label className="block text-sm text-zinc-400 mb-2">Category</label>
          <input name="category" placeholder="Straightener / LED / Hair Dryer" required
            className="w-full p-3 bg-black border border-zinc-700 rounded-lg focus:border-yellow-500 outline-none transition" />
        </div>

        <div>
          <label className="block text-sm text-zinc-400 mb-2">Product Image</label>
          <input name="image" type="file" accept="image/*" required
            className="w-full text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-yellow-600 file:text-black hover:file:bg-yellow-500" />
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-4 rounded-xl transition-all active:scale-95 disabled:opacity-50">
          {loading ? "Adding Product..." : "Add Product to Store"}
        </button>
      </form>
    </div>
  );
}