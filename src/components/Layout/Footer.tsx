import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-dark-800 border-t border-gray-200 dark:border-dark-700 px-4 py-3">
      <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400">
        <div className="mb-2 sm:mb-0">
          <p>
            © {currentYear} Responsive Dashboard. Built with React & TypeScript.
          </p>
        </div>
        <div className="flex space-x-4">
          <button
            onClick={() => alert('Privacy policy')}
            className="hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-sm bg-transparent border-none cursor-pointer"
          >
            Privacy
          </button>
          <button
            onClick={() => alert('Terms of service')}
            className="hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-sm bg-transparent border-none cursor-pointer"
          >
            Terms
          </button>
          <button
            onClick={() => alert('Support contact')}
            className="hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-sm bg-transparent border-none cursor-pointer"
          >
            Support
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
