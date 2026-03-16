"use client";
import { useState } from "react";

export default function ContactSection() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: any) {
    e.preventDefault();
    setStatus("Sending...");

    const data = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      setStatus("Message Sent!");
      e.target.reset();
    } else {
      setStatus("Error sending message.");
    }
  }

  return (
    <section id="contact" className="py-20 bg-black text-white px-10">
      <div className="max-w-4xl mx-auto bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
        <h2 className="text-4xl font-serif text-yellow-500 mb-6 italic">Contact Us</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input name="name" type="text" placeholder="Your Name" required 
              className="bg-black border border-zinc-700 p-4 rounded-xl focus:border-yellow-500 outline-none"/>
            <input name="email" type="email" placeholder="Your Email" required 
              className="bg-black border border-zinc-700 p-4 rounded-xl focus:border-yellow-500 outline-none"/>
          </div>
          <textarea name="message" rows={5} placeholder="How can we help you?" required 
            className="w-full bg-black border border-zinc-700 p-4 rounded-xl focus:border-yellow-500 outline-none"></textarea>
          
          <button type="submit" className="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-4 rounded-xl transition-all">
            Send Message
          </button>
          {status && <p className="text-center text-yellow-500 mt-4">{status}</p>}
        </form>
      </div>
    </section>
  );
}