
import { useState, useEffect, useCallback } from 'react';
import { SavedPrompt } from '../types';

const LIBRARY_KEY = 'alchemy_library';

export const usePromptLibrary = () => {
  const [library, setLibrary] = useState<SavedPrompt[]>([]);

  useEffect(() => {
    try {
      const storedLibrary = localStorage.getItem(LIBRARY_KEY);
      if (storedLibrary) {
        setLibrary(JSON.parse(storedLibrary));
      }
    } catch (error) {
      console.error("Failed to parse prompt library from localStorage", error);
      setLibrary([]);
    }
  }, []);

  const saveLibrary = (newLibrary: SavedPrompt[]) => {
    // Sort by most recent first before saving
    const sortedLibrary = newLibrary.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    setLibrary(sortedLibrary);
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(sortedLibrary));
  };

  const addPrompt = useCallback((prompt: string, originalDetails: string) => {
    const newPrompt: SavedPrompt = {
      id: Date.now(),
      prompt,
      originalDetails,
      timestamp: new Date().toISOString(),
    };
    // Prepend new prompt to ensure it's at the top
    const updatedLibrary = [newPrompt, ...library];
    saveLibrary(updatedLibrary);
  }, [library]);

  const deletePrompt = useCallback((id: number) => {
    const updatedLibrary = library.filter(p => p.id !== id);
    saveLibrary(updatedLibrary);
  }, [library]);

  const isSaved = useCallback((prompt: string) => {
    return library.some(p => p.prompt === prompt);
  }, [library]);


  return { library, addPrompt, deletePrompt, isSaved };
};