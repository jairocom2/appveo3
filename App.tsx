
import React, { useState, useMemo, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterTabs from './components/FilterTabs';
import PromptCard from './components/PromptCard';
import Login from './components/Login';
import Admin from './components/Admin';
import { PROMPTS_DATA, FILTER_TAGS } from './constants';
import { Prompt } from './types';

interface User {
  email: string;
  name: string;
}

type View = 'login' | 'library' | 'admin';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<View>('library');
  const [prompts, setPrompts] = useState<Prompt[]>(PROMPTS_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');
  
  const handleLoginSuccess = useCallback((loggedInUser: User) => {
    setUser(loggedInUser);
  }, []);
  
  const handleLogout = useCallback(() => {
    setUser(null);
  }, []);

  const handleNavigate = useCallback((newView: View) => {
      if (user) { // Can only navigate if logged in
          setView(newView);
      }
  }, [user]);

  const handleAddPrompt = useCallback((newPrompt: Omit<Prompt, 'id'>) => {
      setPrompts(prevPrompts => [
          { ...newPrompt, id: Date.now() }, // Add new prompt with a unique ID
          ...prevPrompts
      ]);
      setView('library'); // Go back to library after adding
  }, []);

  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  }, []);

  const handleFilterChange = useCallback((filter: string) => {
    setActiveFilter(filter);
  }, []);

  const filteredPrompts = useMemo(() => {
    return prompts.filter(prompt => {
      const matchesFilter = activeFilter === 'Todos' || prompt.category === activeFilter;
      const matchesSearch = prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            prompt.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [searchQuery, activeFilter, prompts]);

  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-brand-dark text-brand-text font-sans">
      <Header user={user} onLogout={handleLogout} onNavigate={handleNavigate} />
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
            {view === 'library' && (
                <>
                    <div className="text-center mb-12">
                        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-green">
                        VEO Packs
                        </h1>
                        <p className="mt-2 text-lg text-brand-subtext">
                        Prompts virais prontos para criar vídeos incríveis no VEO3 ✨
                        </p>
                    </div>

                    <div className="mb-8">
                        <SearchBar value={searchQuery} onChange={handleSearchChange} />
                    </div>

                    <div className="mb-10">
                        <FilterTabs 
                        tags={FILTER_TAGS}
                        activeFilter={activeFilter}
                        onFilterChange={handleFilterChange}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPrompts.map(prompt => (
                        <PromptCard key={prompt.id} prompt={prompt} />
                        ))}
                    </div>
                </>
            )}

            {view === 'admin' && (
                <Admin onAddPrompt={handleAddPrompt} onCancel={() => setView('library')} />
            )}
        </div>
      </main>
    </div>
  );
};

export default App;