import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CategoryType, Part } from '../types';

export interface SearchState {
  selectedBrand: string;
  selectedModel: string;
  selectedEngine: string;
  searchTerm: string | null;
  mnfSearchTerm: string | null;
  currentPage: number;
  selectedCategory: number | undefined;
  availableBrands: CategoryType[];
  availableModels: CategoryType[];
  availableEngines: CategoryType[];
  products: Part[];
  totalProducts: number;
  totalPages: number;
  itemsPerPage: number;
}

interface SearchContextProps {
  searchState: SearchState;
  updateSearchState: (updates: Partial<SearchState>) => void;
  clearSearchState: () => void;
  restoreSearchState: (state: SearchState) => void;
  clearSelections: () => void;
}

const defaultSearchState: SearchState = {
  selectedBrand: '',
  selectedModel: '',
  selectedEngine: '',
  searchTerm: null,
  mnfSearchTerm: null,
  currentPage: 1,
  selectedCategory: undefined,
  availableBrands: [],
  availableModels: [],
  availableEngines: [],
  products: [],
  totalProducts: 0,
  totalPages: 0,
  itemsPerPage: 20,
};

const SearchContext = createContext<SearchContextProps | undefined>(undefined);

interface SearchProviderProps {
  children: ReactNode;
}

export const SearchProvider: React.FC<SearchProviderProps> = ({ children }) => {
  const [searchState, setSearchState] = useState<SearchState>(defaultSearchState);

  const updateSearchState = (updates: Partial<SearchState>) => {
    console.log('SearchContext: updateSearchState called with:', updates);
    console.log('SearchContext: current state before update:', searchState);
    
    setSearchState(prev => {
      const newState = { ...prev, ...updates };
      console.log('SearchContext: new state after update:', newState);
      return newState;
    });
  };

  const clearSearchState = () => {
    setSearchState(defaultSearchState);
  };

  const restoreSearchState = (state: SearchState) => {
    setSearchState(state);
  };

  const clearSelections = () => {
    setSearchState(prev => ({
      ...prev,
      selectedBrand: '',
      selectedModel: '',
      selectedEngine: '',
      selectedCategory: undefined,
      availableModels: [],
      availableEngines: [],
    }));
  };

  const value = {
    searchState,
    updateSearchState,
    clearSearchState,
    restoreSearchState,
    clearSelections,
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearchContext = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearchContext must be used within a SearchProvider');
  }
  return context;
};
