// /src/app/favorites/page.tsx
// This can technically be a Server Component since it contains no client hooks.

import MainLayout from '@/components/layouts/MainLayout';
import ProtectedRouteWrapper from '@/components/shared/ProtectedRouteWrapper';
import FavoritesPageContent from '@/components/favorites/FavoritesPageContent'; // <-- New import path

const FavoritesPage = () => {
  return (
    <MainLayout>
      <ProtectedRouteWrapper featureName="Saved Designs">
        {/* Render the client-side content component */}
        <FavoritesPageContent /> 
      </ProtectedRouteWrapper>
    </MainLayout>
  );
};

export default FavoritesPage;