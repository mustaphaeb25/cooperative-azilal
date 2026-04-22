import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ToastContainer } from '@/components/ui/Toast';
import { useUIStore } from '@/store/uiStore';
import { SearchBar } from '@/components/features/SearchBar';

export function Layout() {
  const { toasts, removeToast, isSearchOpen, setSearchOpen } = useUIStore();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ToastContainer toasts={toasts} onClose={removeToast} />
      
      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-20" onClick={() => setSearchOpen(false)}>
          <div className="w-full max-w-2xl mx-4" onClick={(e) => e.stopPropagation()}>
            <SearchBar isModal onClose={() => setSearchOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Layout;