import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { mainnet, polygon, bsc, arbitrum, optimism, sepolia } from 'wagmi/chains';

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || 'demo_project_id';

export const config = getDefaultConfig({
  appName: 'Digital Crypto Vault',
  projectId,
  chains: [mainnet, polygon, bsc, arbitrum, optimism, sepolia],
  ssr: false,
});
