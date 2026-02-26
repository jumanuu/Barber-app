import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
  const { user, worker, logout } = useAuth();
  const { language, t, toggleLanguage } = useLanguage();
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gray-900 dark:bg-gray-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-xl font-bold text-amber-500">
              Barbería
            </Link>
            {user && (
              <div className="flex space-x-4">
                <Link to="/" className="hover:text-amber-500 transition">
                  {t('home')}
                </Link>
                <Link to="/map" className="hover:text-amber-500 transition">
                  {t('franchises')}
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="hover:text-amber-500 transition">
                    {t('admin')}
                  </Link>
                )}
                <Link to="/perfil" className="hover:text-amber-500 transition">
                  {t('profile')}
                </Link>
                {worker && (
                  <>
                    <Link to="/worker" className="hover:text-amber-500 transition">
                      {t('panel')}
                    </Link>
                    <Link to="/agenda" className="hover:text-amber-500 transition">
                      {t('agenda')}
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 hover:text-amber-500 transition text-sm"
              title={t('language')}
            >
              <span>{language === 'es' ? '🇪🇸' : '🇺🇸'}</span>
              <span>{language.toUpperCase()}</span>
            </button>
            
            <button
              onClick={toggleDarkMode}
              className="p-2 hover:text-amber-500 transition"
              title={darkMode ? t('lightMode') : t('darkMode')}
            >
              {darkMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="flex items-center space-x-2 hover:text-amber-500 transition"
                >
                  <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center">
                    <span className="text-sm font-bold">{user.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <span className="text-sm">{user.name}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-800 dark:bg-gray-800 rounded-lg shadow-lg py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-700">
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                    {!worker && (
                      <Link
                        to="/mis-citas"
                        className="block px-4 py-2 hover:bg-gray-700 transition"
                        onClick={() => setShowMenu(false)}
                      >
                        {t('myAppointments')}
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-700 transition text-red-400"
                    >
                      {t('logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hover:text-amber-500 transition"
                >
                  {t('login')}
                </Link>
                <Link
                  to="/register"
                  className="bg-amber-600 hover:bg-amber-700 px-4 py-2 rounded-md text-sm transition"
                >
                  {t('register')}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
