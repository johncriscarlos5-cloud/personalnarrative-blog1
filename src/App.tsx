import { useEffect, useState } from 'react';
import { Navbar, PageRoute } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutMeView } from './components/AboutMeView';
import { PersonalNarrativeView } from './components/PersonalNarrativeView';
import { JournalView } from './components/JournalView';
import { ContactView } from './components/ContactView';
import { BlogPost } from './data/blogData';

const VALID_PAGES: PageRoute[] = ['home', 'about', 'narrative', 'journal', 'contact'];

function getInitialPage(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Entries');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageRoute;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (page !== 'journal') {
      setSelectedPost(null);
    }
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPost = (post: BlogPost) => {
    if (post.id === 'la-union-core-memory') {
      handleNavigate('narrative');
      return;
    }
    setSelectedPost(post);
    setCurrentPage('journal');
    window.location.hash = 'journal';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
  };

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
    setSelectedPost(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F2942]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 lg:gap-10 items-start">
          {/* Primary Content Column */}
          <div className="min-w-0">
            {currentPage === 'home' && (
              <HomeView
                onNavigate={handleNavigate}
                onSelectPost={handleSelectPost}
              />
            )}
            {currentPage === 'about' && (
              <AboutMeView onNavigate={handleNavigate} />
            )}
            {currentPage === 'narrative' && (
              <PersonalNarrativeView onNavigate={handleNavigate} />
            )}
            {currentPage === 'journal' && (
              <JournalView
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                activeCategory={activeCategory}
                onSelectCategory={handleSelectCategory}
                selectedPost={selectedPost}
                onSelectPost={setSelectedPost}
              />
            )}
            {currentPage === 'contact' && <ContactView />}
          </div>

          {/* Persistent Sidebar */}
          <div className="lg:sticky lg:top-24">
            <Sidebar
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              onSelectPost={handleSelectPost}
              onSelectCategory={handleSelectCategory}
              onNavigate={handleNavigate}
              activeCategory={activeCategory}
            />
          </div>
        </div>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
