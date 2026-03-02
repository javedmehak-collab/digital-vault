export interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  chainId: number;
  logoURI?: string;
  balance?: string;
  balanceUSD?: number;
  priceUSD?: number;
  priceChange24h?: number;
}

export interface NFT {
  tokenId: string;
  contractAddress: string;
  name: string;
  description?: string;
  image?: string;
  collectionName?: string;
  chainId: number;
}

export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timestamp: number;
  status: 'pending' | 'confirmed' | 'failed';
  tokenSymbol?: string;
  tokenAmount?: string;
  gasUsed?: string;
  gasPrice?: string;
  chainId: number;
}

export interface Chain {
  id: number;
  name: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  rpcUrls: {
    default: { http: string[] };
    public: { http: string[] };
  };
  blockExplorers: {
    default: { name: string; url: string };
  };
  testnet?: boolean;
}

export interface WalletState {
  address: string | undefined;
  chainId: number | undefined;
  isConnected: boolean;
  isConnecting: boolean;
  balance: string | undefined;
}

export interface DeFiPosition {
  protocol: string;
  type: 'lending' | 'staking' | 'liquidity';
  asset: string;
  amount: string;
  valueUSD: number;
  apy: number;
}

export interface BackupData {
  version: string;
  timestamp: number;
  encryptedData: string;
  ipfsHash?: string;
}
