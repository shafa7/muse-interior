// /src/app/page.tsx
import MainLayout from '@/components/layouts/MainLayout';
import DesignStyles from '@/components/sections/DesignStyles';
import Services from '@/components/sections/Services';
import GalleryPreview from '@/components/sections/GalleryPreview'; // Using the encapsulated component
import Button from '@/components/ui/Button';
import Link from 'next/link';

const HomePage = () => {
  return (
    <MainLayout>
      {/* 1. Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-main.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 p-4 max-w-4xl">
          <h1 className="text-5xl sm:text-7xl font-serif font-extrabold text-white mb-4 leading-tight">
            Designing Your Vision, Creating MUSE
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 mb-8">
            Sophisticated interiors for modern living.
          </p>
          <Button variant="primary" asChild className="text-lg">
            <Link href="/quote">Request a Consultation</Link>
          </Button>
        </div>
      </section>

      {/* 2. Design Styles Section (with Slider) */}
      <DesignStyles />
      
      {/* 3. Services Section */}
      <Services />

      {/* 4. Project Gallery Preview */}
      <GalleryPreview />
      
    </MainLayout>
  );
};

export default HomePage;