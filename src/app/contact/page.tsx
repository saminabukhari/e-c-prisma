import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";

export default function ContactPage() {
  return (
    <main className="bg-black min-h-screen text-white">
      <Navbar />
      <div className="py-20">
        <ContactSection />
      </div>
    </main>
  );
}