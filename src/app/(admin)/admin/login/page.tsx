"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple logic: Change these to your actual credentials
    if (email === "admin@electric.com" && password === "admin123") {
      localStorage.setItem("admin_auth", "true"); // Temporary for demo, real use NextAuth
      router.push("/admin/dashboard");
    } else {
      setError("Invalid Email or Password!");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-zinc-900 p-8 rounded-2xl border border-yellow-600/30 w-full max-w-md shadow-2xl">
        <h2 className="text-3xl font-serif text-yellow-500 font-bold mb-6 text-center italic">Admin Access</h2>
        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="email" placeholder="Email" required
            className="w-full bg-black border border-zinc-800 p-3 rounded text-white focus:border-yellow-500 outline-none"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" placeholder="Password" required
            className="w-full bg-black border border-zinc-800 p-3 rounded text-white focus:border-yellow-500 outline-none"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-3 rounded transition-all duration-300">
            Login to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}