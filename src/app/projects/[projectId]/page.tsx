import MainLayout from '@/components/layouts/MainLayout';
import ImagePreview from '@/components/projects/ImagePreview';
import FavoriteButton from '@/components/projects/FavoriteButton'; 
import { PROJECTS } from '@/data/dummyData';
import { MapPin, Tag } from 'lucide-react';
import { notFound } from 'next/navigation';

interface ProjectDetailPageProps {
    params: { projectId: string };
}

const ProjectDetailPage = ({ params }: ProjectDetailPageProps) => {
    // 1. Find the project based on the dynamic ID
    const project = PROJECTS.find(p => p.id === params.projectId);

    if (!project) {
        // Next.js standard way to handle missing dynamic content
        notFound(); 
    }

    return (
        <MainLayout>
            <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                
                {/* Title and Meta */}
                <header className="mb-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-serif font-extrabold text-primary mb-3">
                        {project.title}
                    </h1>
                    <div className="flex items-center justify-center space-x-4 text-lg text-gray-600 dark:text-gray-400">
                        <span className="flex items-center"><MapPin className="h-5 w-5 mr-1" /> {project.location}</span>
                        <span className="flex items-center"><Tag className="h-5 w-5 mr-1" /> {project.style}</span>
                    </div>
                </header>

                {/* 2. Image Preview (Client Component) */}
                <div className="mb-12">
                    <ImagePreview images={project.images} title={project.title} />
                </div>

                {/* Details and Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    
                    {/* Description */}
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-serif font-bold mb-4 border-b pb-2">
                            Project Overview
                        </h2>
                        <p className="text-lg leading-relaxed text-text-light dark:text-gray-300">
                            {project.description}
                        </p>
                        <p className="mt-6 text-lg italic text-gray-700 dark:text-gray-500">
                            MUSE's approach for this project focused on integrating the client's desire for {project.style} elegance with high functionality in a {project.location} environment.
                        </p>
                    </div>

                    {/* Sidebar / Actions */}
                    <div className="lg:col-span-1 p-6 bg-card-light dark:bg-card-dark rounded-xl shadow-inner">
                        <h3 className="text-2xl font-serif font-bold mb-4">Project Details</h3>
                        <ul className="space-y-3">
                            <li className="flex justify-between border-b border-gray-300 dark:border-gray-700 pb-2">
                                <span className="font-medium">Design Style:</span>
                                <span className="text-primary">{project.style}</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-300 dark:border-gray-700 pb-2">
                                <span className="font-medium">Location:</span>
                                <span>{project.location}</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-300 dark:border-gray-700 pb-2">
                                <span className="font-medium">Status:</span>
                                <span>Completed 2024</span>
                            </li>
                        </ul>
                        
                        {/* 3. Favorite Button (Client Component used directly in SC) */}
                        <div className="mt-8 space-y-4">
                            <FavoriteButton projectId={project.id} size="lg" /> 
                        </div>
                    </div>
                </div>
            </article>
        </MainLayout>
    );
};

export default ProjectDetailPage;