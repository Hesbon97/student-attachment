import { useNavigate, useLocation } from 'react-router-dom';
import { Page } from '../types';
import { useAuth } from '../contexts/AuthContext';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, userProfile } = useAuth();

  const currentPage = location.pathname === '/' ? 'home' : location.pathname.slice(1) as Page;

  return (
    <header className="border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">iL</span>
            </div>
            <span className="text-2xl text-black">interlink</span>
          </button>

          {/* Navigation */}
          <nav className="flex items-center gap-8">
            <button
              onClick={() => navigate('/')}
              className={`text-lg transition-colors ${
                currentPage === 'home' 
                  ? 'text-black' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => navigate('/about')}
              className={`text-lg transition-colors ${
                currentPage === 'about' 
                  ? 'text-black' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              About
            </button>
            <button
              onClick={() => navigate('/vacancies')}
              className={`text-lg transition-colors ${
                currentPage === 'vacancies' 
                  ? 'text-black' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              Vacancies
            </button>
            {user && userProfile?.userType === 'company' && (
              <button
                onClick={() => navigate('/dashboard')}
                className={`text-lg transition-colors ${
                  currentPage === 'dashboard' 
                    ? 'text-black' 
                    : 'text-gray-500 hover:text-black'
                }`}
              >
                Dashboard
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
