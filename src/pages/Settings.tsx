import { useTheme } from '../contexts/ThemeContext';

export const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Settings</h1>

      <div className="card">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Appearance</h2>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-medium text-gray-900 dark:text-white">Theme</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Choose your preferred theme
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="btn-secondary"
          >
            {theme === 'dark' ? 'Dark' : 'Light'}
          </button>
        </div>
      </div>

      <div className="card mt-6">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Network</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Network settings will be available soon
        </p>
      </div>
    </div>
  );
};
