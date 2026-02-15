import { useAccount, useBalance } from 'wagmi';
import { formatAddress, formatBalance, formatUSD } from '../utils/formatters';
import { Copy, ExternalLink } from 'lucide-react';
import { copyToClipboard } from '../utils/formatters';
import toast from 'react-hot-toast';
import { getBlockExplorerUrl } from '../constants/chains';

export const Dashboard = () => {
  const { address, chain } = useAccount();
  const { data: balance } = useBalance({ address });

  const handleCopyAddress = async () => {
    if (address) {
      const success = await copyToClipboard(address);
      if (success) {
        toast.success('Address copied to clipboard!');
      } else {
        toast.error('Failed to copy address');
      }
    }
  };

  if (!address) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card text-center py-12">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Connect Your Wallet
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please connect your wallet to view your dashboard
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Dashboard</h1>

      {/* Wallet Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Wallet Address */}
        <div className="card">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
            Wallet Address
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-lg font-mono text-gray-900 dark:text-white">
              {formatAddress(address)}
            </span>
            <div className="flex space-x-2">
              <button
                onClick={handleCopyAddress}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                title="Copy address"
              >
                <Copy className="h-4 w-4 text-gray-600 dark:text-gray-400" />
              </button>
              <a
                href={getBlockExplorerUrl(chain?.id || 1, address, 'address')}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                title="View on explorer"
              >
                <ExternalLink className="h-4 w-4 text-gray-600 dark:text-gray-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Native Balance */}
        <div className="card">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
            {balance?.symbol || 'Balance'}
          </h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {balance ? formatBalance(balance.value.toString(), balance.decimals) : '0'} {balance?.symbol}
          </p>
        </div>

        {/* Total Value */}
        <div className="card">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
            Total Portfolio Value
          </h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatUSD(0)}
          </p>
          <p className="text-sm text-green-600 dark:text-green-400">+0.00%</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="btn-primary">Send</button>
          <button className="btn-primary">Receive</button>
          <button className="btn-primary">Swap</button>
          <button className="btn-primary">Stake</button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Recent Activity</h2>
        <div className="text-center py-8 text-gray-600 dark:text-gray-400">
          No recent transactions
        </div>
      </div>
    </div>
  );
};
