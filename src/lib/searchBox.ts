import { createContext, useContext } from 'react';

/* The search text is shared by the header search and the big search on the
   home page, so both boxes show the same words and lead to the same results. */
export interface SearchBox { query: string; type: (value: string) => void; run: (value: string) => void }

export const SearchContext = createContext<SearchBox>({ query: '', type: () => {}, run: () => {} });
export const useSearchBox = () => useContext(SearchContext);
