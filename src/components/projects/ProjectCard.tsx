// /src/components/projects/ProjectCard.tsx
import Link from 'next/link';
import { Project } from '@/data/dummyData';
import { Heart } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../shared/ReduxProvider';
import { toggleFavorite } from '@/redux/features/designSlice';
import Button from '../ui/Button';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector(state => state.auth.isLoggedIn);
  const isFavorited = useAppSelector(state => 
    state.design.favoriteProjectIds.includes(project.id)
  );

  const handleToggleFavorite = () => {
    if (isLoggedIn) {
      dispatch(toggleFavorite(project.id));
    } else {
      // In a real app, you might show a toast: "Please log in to save favorites."
      alert("Please log in to save favorites!"); 
    }
  };

  return (
    <div className="group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-bg-light dark:bg-card-dark">
      {/* Image Container with Overlay */}
      <div className="relative h-60 overflow-hidden">
        <img 
          src={project.images[0]} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Favorite Button Overlay */}
        <Button
          variant="ghost"
          onClick={handleToggleFavorite}
          disabled={!isLoggedIn}
          className="absolute top-4 right-4 p-2 bg-black bg-opacity-30 rounded-full hover:bg-opacity-50 transition-opacity"
        >
          <Heart 
            className={`h-6 w-6 transition-colors duration-300 ${
              isFavorited ? 'fill-red-500 text-red-500' : 'text-white'
            }`} 
          />
        </Button>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-serif font-semibold mb-1 hover:text-primary transition-colors">
          <Link href={`/projects/${project.id}`}>{project.title}</Link>
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{project.style} - {project.location}</p>
        <Link href={`/projects/${project.id}`} className="text-primary font-medium text-sm hover:underline transition-colors">
          View Details &rarr;
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;