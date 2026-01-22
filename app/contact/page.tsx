import ContactHero from "./components/ContactHero";
import ContactForm from "./components/ContactForm";
import ContactInfo from "./components/ContactInfo";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50/50">
      <ContactHero />
      
      <div className="container mx-auto px-4 md:px-6 py-20 -mt-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Form Section (Main Focus) */}
            <div className="lg:col-span-7 xl:col-span-8">
                <ContactForm />
            </div>

            {/* Info Section (Sidebar) */}
            <div className="lg:col-span-5 xl:col-span-4 space-y-8">
                <ContactInfo />
            </div>
            
        </div>
      </div>
    </main>
  );
}
