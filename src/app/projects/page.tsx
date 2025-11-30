// /src/app/projects/page.tsx
import MainLayout from '@/components/layouts/MainLayout';
import ProjectCard from '@/components/projects/ProjectCard';
import { PROJECTS } from '@/data/dummyData';
import { Fragment } from 'react';

const ProjectsGalleryPage = () => {
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h1 className="text-5xl font-serif font-bold text-center mb-4 text-text-light dark:text-text-dark">
          Our Completed Projects
        </h1>
        <p className="text-xl text-center mb-12 max-w-3xl mx-auto text-gray-600 dark:text-gray-400">
          Browse through our curated portfolio of residential and commercial interior projects.
        </p>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default ProjectsGalleryPage;