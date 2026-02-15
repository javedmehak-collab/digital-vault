import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Wallet, Lock, Globe, Zap } from 'lucide-react';

export const Landing = () => {
  const { isConnected } = useAccount();
  const navigate = useNavigate();

  useEffect(() => {
    if (isConnected) {
      navigate('/dashboard');
    }
  }, [isConnected, navigate]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <Wallet className="h-20 w-20 text-primary-600 mx-auto mb-6" />
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Digital Crypto Vault
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Your secure, decentralized gateway to manage cryptocurrency assets
            </p>
          </div>

          <div className="mb-12">
            <ConnectButton />
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="card">
              <Lock className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Secure & Private
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Your keys, your crypto. We never access your private keys.
              </p>
            </div>

            <div className="card">
              <Globe className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Multi-Chain Support
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Manage assets across Ethereum, Polygon, BSC, and more.
              </p>
            </div>

            <div className="card">
              <Zap className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                DeFi Integration
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Swap, stake, and manage your DeFi positions in one place.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
