// /src/components/sections/Services.tsx
import { SERVICES } from '@/data/dummyData';
import { Lightbulb, LayoutGrid, Sofa, Home } from 'lucide-react'; // Example icons

// Helper function to map dummy icon names to Lucide icons
const getServiceIcon = (iconName: string) => {
    switch (iconName) {
        case '📐': return LayoutGrid;
        case '🖥️': return Lightbulb;
        case '🪑': return Sofa;
        case '🏠': return Home;
        default: return Lightbulb;
    }
};

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-card-light dark:bg-card-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-serif font-bold text-center mb-6 text-primary">
          Our Services
        </h2>
        <p className="text-center text-lg mb-12 max-w-3xl mx-auto text-text-light dark:text-gray-300">
          From initial concept to final execution, MUSE provides comprehensive design solutions tailored to your vision.
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            const Icon = getServiceIcon(service.icon);
            return (
              <div 
                key={service.id} 
                className="p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 bg-bg-light dark:bg-bg-dark border border-gray-200 dark:border-gray-700"
              >
                <div className="text-primary mb-4">
                  <Icon className="h-10 w-10 stroke-1" />
                </div>
                <h3 className="text-2xl font-serif font-semibold mb-3">
                  {service.name}
                </h3>
                <p className="text-base text-gray-700 dark:text-gray-400">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;