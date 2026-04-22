import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Search } from 'lucide-react';
import Button from '@/components/ui/Button';

export function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-9xl font-bold text-secondary-200">404</h1>
        <h2 className="text-2xl font-semibold text-secondary-900 mt-4 mb-2">Page Not Found</h2>
        <p className="text-secondary-600 mb-8 max-w-md mx-auto">
          Sorry, we couldn't find the page you're looking for. The page might have been removed or renamed.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button>
              <Home className="h-4 w-4 mr-2" />
              Go Home
            </Button>
          </Link>
          <Link to="/shop">
            <Button variant="outline">
              <Search className="h-4 w-4 mr-2" />
              Browse Shop
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;