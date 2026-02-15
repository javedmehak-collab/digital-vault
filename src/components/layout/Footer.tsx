import { useAccount, useChainId } from 'wagmi';
import { getChainName } from '../../constants/chains';

export const Footer = () => {
  const { isConnected } = useAccount();
  const chainId = useChainId();

  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            © 2026 Digital Crypto Vault. All rights reserved.
          </div>

          {isConnected && (
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Connected to {getChainName(chainId)}
                </span>
              </div>
            </div>
          )}

          <div className="text-sm text-gray-600 dark:text-gray-400">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              Documentation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
