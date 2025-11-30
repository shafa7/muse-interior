export interface Project {
  id: string;
  title: string;
  style: 'Modern' | 'Rustic' | 'Minimalist' | 'Bohemian';
  location: string;
  description: string;
  images: string[]; // Dummy image URLs or paths
  isFeatured: boolean;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  icon: string; // Dummy icon name for display
}

export interface DesignStyle {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
}

// --- Dummy Data Content ---

export const PROJECTS: Project[] = [
  {
    id: 'proj-001',
    title: 'The Coastal Haven',
    style: 'Modern',
    location: 'Miami, FL',
    description: 'A blend of sleek lines and natural textures, focusing on open space and maximizing natural light. Features custom millwork and large-format porcelain tile.',
    images: ['/images/project1-main.jpg', '/images/project1-living.jpg', '/images/project1-kitchen.jpg'],
    isFeatured: true,
  },
  {
    id: 'proj-002',
    title: 'Rustic Mountain Retreat',
    style: 'Rustic',
    location: 'Aspen, CO',
    description: 'Warm, cozy design using reclaimed wood, stone fireplaces, and deep, comfortable seating. Perfect for cold-weather relaxation.',
    images: ['/images/project2-main.jpg', '/images/project2-den.jpg'],
    isFeatured: false,
  },
  {
    id: 'proj-003',
    title: 'Urban Minimalist Loft',
    style: 'Minimalist',
    location: 'New York, NY',
    description: 'Clean, clutter-free design emphasizing functionality and quality over quantity. Limited color palette with strategic pops of color.',
    images: ['/images/project3-main.jpg', '/images/project3-bedroom.jpg'],
    isFeatured: true,
  },
];

export const SERVICES: Service[] = [
  { id: 1, name: 'Space Planning', description: 'Optimizing the layout for flow and function.', icon: '📐' },
  { id: 2, name: '3D Visualization', description: 'Creating photorealistic renders before construction begins.', icon: '🖥️' },
  { id: 3, name: 'Custom Furniture Design', description: 'Bespoke pieces tailored to your space and style.', icon: '🪑' },
  { id: 4, name: 'Full Home Renovation', description: 'Managing the design process from concept to completion.', icon: '🏠' },
];

export const DESIGN_STYLES: DesignStyle[] = [
  { id: 1, name: 'Modern', description: 'Clean, unadorned, and functional.', imageUrl: '/images/style-modern.jpg' },
  { id: 2, name: 'Rustic', description: 'Natural, rough, and earthy materials.', imageUrl: '/images/style-rustic.jpg' },
  { id: 3, name: 'Minimalist', description: 'Less is more, with a focus on essential elements.', imageUrl: '/images/style-minimalist.jpg' },
  { id: 4, name: 'Bohemian', description: 'Eclectic, carefree, and vibrant textures.', imageUrl: '/images/style-bohemian.jpg' },
];