// /src/redux/features/designSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface DesignState {
  favoriteProjectIds: string[]; // Stores IDs of favorited projects
}

const initialState: DesignState = {
  favoriteProjectIds: [],
};

export const designSlice = createSlice({
  name: 'design',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const projectId = action.payload;
      const index = state.favoriteProjectIds.indexOf(projectId);

      if (index === -1) {
        // Add to favorites
        state.favoriteProjectIds.push(projectId);
      } else {
        // Remove from favorites
        state.favoriteProjectIds.splice(index, 1);
      }
    },
    // Useful for clearing state on logout if needed
    clearFavorites: (state) => {
      state.favoriteProjectIds = [];
    }
  },
});

export const { toggleFavorite, clearFavorites } = designSlice.actions;
export default designSlice.reducer;