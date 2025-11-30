// /src/app/quote/page.tsx
import MainLayout from '@/components/layouts/MainLayout';
import ProtectedRouteWrapper from '@/components/shared/ProtectedRouteWrapper';
import QuoteForm from '@/components/forms/QuoteForm';

const RequestQuotePage = () => {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        <h1 className="text-5xl font-serif font-bold text-center mb-4 text-primary">
          Request a Quote
        </h1>
        <p className="text-xl text-center mb-12 max-w-3xl mx-auto text-gray-600 dark:text-gray-400">
          Tell us about your project and we'll be in touch to discuss details.
        </p>

        <ProtectedRouteWrapper featureName="Quote Form">
          <QuoteForm />
        </ProtectedRouteWrapper>
        
      </div>
    </MainLayout>
  );
};

export default RequestQuotePage;