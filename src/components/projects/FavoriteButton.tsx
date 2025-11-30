// /src/components/projects/FavoriteButton.tsx
'use client';

import { Heart } from 'lucide-react';
import Button from '../ui/Button';
import { useAppDispatch, useAppSelector } from '@/components/shared/ReduxProvider';
import { toggleFavorite } from '@/redux/features/designSlice';

interface FavoriteButtonProps {
  projectId: string;
  // Optional: Used for styling if the button is small (e.g., on a card) vs large (e.g., on a detail page)
  size?: 'sm' | 'lg'; 
}

const FavoriteButton = ({ projectId, size = 'sm' }: FavoriteButtonProps) => {
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector(state => state.auth.isLoggedIn);
  const isFavorited = useAppSelector(state => 
    state.design.favoriteProjectIds.includes(projectId)
  );

  const handleToggleFavorite = () => {
    if (isLoggedIn) {
      dispatch(toggleFavorite(projectId));
    } else {
      // Show an alert/toast to the user if they try to save without login
      alert("Please log in to save this design to your favorites!"); 
    }
  };

  const Icon = Heart;
  const iconClasses = size === 'lg' ? 'h-6 w-6 mr-2' : 'h-5 w-5';

  return (
    <Button
      variant={isFavorited ? 'primary' : 'secondary'}
      onClick={handleToggleFavorite}
      disabled={!isLoggedIn}
      className={size === 'lg' ? 'py-3 px-6' : 'py-2 px-4'}
    >
      <div className="flex items-center">
        <Icon 
          className={iconClasses} 
          // Fill the heart if favorited, otherwise just show the outline
          fill={isFavorited ? 'currentColor' : 'none'} 
          strokeWidth={1.5}
        />
        {size === 'lg' && (
          <span>{isFavorited ? 'Saved to Favorites' : 'Save Design'}</span>
        )}
      </div>
    </Button>
  );
};

export default FavoriteButton;