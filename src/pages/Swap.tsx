import { useAccount } from 'wagmi';

export const Swap = () => {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card text-center py-12">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Connect Your Wallet
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please connect your wallet to swap tokens
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
          Swap
        </h1>

        <div className="card">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              From
            </label>
            <input
              type="text"
              placeholder="0.0"
              className="input"
            />
          </div>

          <div className="text-center mb-4">
            <button className="p-2 bg-gray-200 dark:bg-gray-700 rounded-full">
              ↓
            </button>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              To
            </label>
            <input
              type="text"
              placeholder="0.0"
              className="input"
            />
          </div>

          <button className="btn-primary w-full" disabled>
            Coming Soon
          </button>
        </div>
      </div>
    </div>
  );
};
