// /src/components/favorites/FavoritesPageContent.tsx
'use client'; // <-- Keep this directive here!

import ProjectCard from '@/components/projects/ProjectCard';
import { useAppSelector } from '@/components/shared/ReduxProvider';
import { PROJECTS } from '@/data/dummyData';
import { Heart } from 'lucide-react';
import Link from 'next/link';

const FavoritesPageContent = () => {
  const favoriteIds = useAppSelector((state) => state.design.favoriteProjectIds);
  
  // Filter the full project list to get only the favorited projects
  const favoriteProjects = PROJECTS.filter(project => favoriteIds.includes(project.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-5xl font-serif font-bold text-center mb-4 text-primary">
        Your Saved Designs
      </h1>
      
      {/* --- Display logic based on favorited projects --- */}
      {favoriteProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[30vh] text-center p-8 border border-dashed border-gray-400 dark:border-gray-600 rounded-xl my-10">
          <Heart className="h-10 w-10 text-gray-400 mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            You haven't saved any designs yet.
          </p>
          <Link href="/projects" className="text-primary font-medium hover:underline">
            Start browsing our projects
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {favoriteProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPageContent;