# Digital Crypto Vault - Web3 DApp

A secure, decentralized application for managing your cryptocurrency assets across multiple blockchains.

## 🚀 Features

- 🔐 **Secure Wallet Connection** - Multi-wallet support via RainbowKit (MetaMask, WalletConnect, Coinbase Wallet, etc.)
- 🌐 **Multi-Chain Support** - Ethereum, Polygon, BSC, Arbitrum, Optimism, and testnets
- 💰 **Asset Management** - View and manage tokens and NFTs across all connected networks
- 🔄 **DeFi Integration** - Swap tokens, stake assets, and manage DeFi positions
- 📊 **Real-time Dashboard** - Live portfolio tracking with price feeds
- 📈 **Transaction History** - Complete on-chain transaction history
- 🎨 **Modern UI** - Responsive design with dark/light theme support
- 🔒 **Privacy First** - Your keys never leave your wallet

## 🛠️ Technology Stack

- **Frontend**: React 18+ with TypeScript
- **Styling**: Tailwind CSS
- **Web3**: wagmi + ethers.js + RainbowKit
- **Routing**: React Router v6
- **State Management**: React Context + Hooks
- **Build Tool**: Vite

## 📋 Prerequisites

- Node.js 18+ and npm
- A Web3 wallet (MetaMask, Coinbase Wallet, etc.)
- WalletConnect Project ID (get one at [WalletConnect Cloud](https://cloud.walletconnect.com))

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/javedmehak-collab/digital-vault.git
cd digital-vault
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example environment file and add your configuration:

```bash
cp .env.example .env
```

Edit `.env` and add your WalletConnect Project ID:

```env
VITE_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Build for production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
digital-vault/
├── src/
│   ├── components/
│   │   ├── layout/          # Header, Footer, Navigation
│   │   ├── web3/            # Wallet connection components
│   │   ├── assets/          # Token & NFT components
│   │   └── defi/            # DeFi integration components
│   ├── contexts/            # React contexts (Theme, Web3)
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # Page components
│   ├── utils/               # Utility functions
│   ├── constants/           # Chain configs, ABIs
│   ├── types/               # TypeScript types
│   ├── App.tsx              # Main app component
│   └── main.tsx             # App entry point
├── public/                  # Static assets
├── .env.example             # Environment variables template
├── package.json
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite configuration
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Supported Networks

### Mainnets
- Ethereum (Chain ID: 1)
- Polygon (Chain ID: 137)
- BNB Smart Chain (Chain ID: 56)
- Arbitrum (Chain ID: 42161)
- Optimism (Chain ID: 10)

### Testnets
- Sepolia (Chain ID: 11155111)

## 🔐 Security

- **Never share your private keys** - This app uses Web3 wallets and never has access to your private keys
- **Verify transactions** - Always review transaction details before signing
- **Use testnets first** - Test the app on testnets before using real funds
- **Keep software updated** - Regularly update dependencies for security patches

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [RainbowKit](https://www.rainbowkit.com/) - Wallet connection UI
- [wagmi](https://wagmi.sh/) - React hooks for Ethereum
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - Styling

## 📞 Support

For questions or issues, please open an issue on GitHub.

---

**⚠️ Disclaimer**: This software is provided "as is" without warranty. Use at your own risk. Always do your own research and never invest more than you can afford to lose.
