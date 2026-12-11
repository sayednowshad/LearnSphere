import React, { createContext, useContext, useState } from 'react';

interface SavedContextType {
  likedIds: string[];
  toggleLike: (id: string) => void;
  isLiked: (id: string) => boolean;
}

const SavedContext = createContext<SavedContextType>({
  likedIds: [],
  toggleLike: () => {},
  isLiked: () => false,
});

export function SavedProvider({ children }: { children: React.ReactNode }) {
  // Pre-seeded with 3 starter wishlist items so you can see the badge immediately
  const [likedIds, setLikedIds] = useState<string[]>(['r1', 'sp1', 'g1']);

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isLiked = (id: string) => likedIds.includes(id);

  return (
    <SavedContext.Provider value={{ likedIds, toggleLike, isLiked }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}