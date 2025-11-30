// /src/components/sections/GalleryPreview.tsx

import ProjectCard from '@/components/projects/ProjectCard';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { PROJECTS } from '@/data/dummyData';

// Filter the projects to show only featured ones (e.g., top 3)
const featuredProjects = PROJECTS.filter(p => p.isFeatured).slice(0, 3);

const GalleryPreview = () => {
  return (
    <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl lg:text-5xl font-serif font-bold text-center mb-6 text-primary">
        Featured Projects
      </h2>
      <p className="text-center text-lg mb-12 max-w-3xl mx-auto text-text-light dark:text-gray-300">
        A glimpse into our portfolio of completed projects that define luxury and functionality.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="text-center mt-12">
        <Button variant="secondary" asChild>
          <Link href="/projects">View All Projects</Link>
        </Button>
      </div>
    </section>
  );
};

export default GalleryPreview;