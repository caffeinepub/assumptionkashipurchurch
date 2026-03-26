import AboutEvents from "@/components/AboutEvents";
import AdminContent from "@/components/AdminContent";
import AdminGallery from "@/components/AdminGallery";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PhotoGallery from "@/components/PhotoGallery";
import SermonsContact from "@/components/SermonsContact";
import ServiceTimes from "@/components/ServiceTimes";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ServiceTimes />
        <AboutEvents />
        <SermonsContact />
        <PhotoGallery />
        <AdminGallery />
        <AdminContent />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
