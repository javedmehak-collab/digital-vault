import { useAccount } from 'wagmi';

export const Transactions = () => {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card text-center py-12">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Connect Your Wallet
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please connect your wallet to view transactions
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        Transaction History
      </h1>

      <div className="card">
        <div className="text-center py-8 text-gray-600 dark:text-gray-400">
          No transactions found
        </div>
      </div>
    </div>
  );
};
