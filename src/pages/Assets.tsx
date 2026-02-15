import { useAccount } from 'wagmi';

export const Assets = () => {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card text-center py-12">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Connect Your Wallet
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please connect your wallet to view your assets
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Assets</h1>

      {/* Tokens */}
      <div className="card mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Tokens</h2>
        <div className="text-center py-8 text-gray-600 dark:text-gray-400">
          No tokens found
        </div>
      </div>

      {/* NFTs */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">NFTs</h2>
        <div className="text-center py-8 text-gray-600 dark:text-gray-400">
          No NFTs found
        </div>
      </div>
    </div>
  );
};
