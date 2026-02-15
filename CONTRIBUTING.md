# Contributing to Digital Crypto Vault

Thank you for your interest in contributing to Digital Crypto Vault! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Respect different viewpoints and experiences

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- A Web3 wallet for testing (MetaMask recommended)
- WalletConnect Project ID

### Setup Development Environment

1. **Fork the repository**
   - Click the "Fork" button on GitHub

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/digital-vault.git
   cd digital-vault
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Set up environment**
   ```bash
   cp .env.example .env
   # Add your WalletConnect Project ID
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## Development Workflow

### Branch Naming

Use descriptive branch names:
- `feature/wallet-integration`
- `fix/theme-toggle-bug`
- `docs/update-readme`

### Making Changes

1. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments for complex logic

3. **Test your changes**
   ```bash
   npm run lint
   npm run build
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

   Follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation changes
   - `style:` - Code style changes (formatting, etc.)
   - `refactor:` - Code refactoring
   - `test:` - Adding or updating tests
   - `chore:` - Maintenance tasks

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Go to the original repository on GitHub
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template

## Code Style Guidelines

### TypeScript

- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` type when possible
- Use strict mode

```typescript
// Good
interface TokenProps {
  address: string;
  symbol: string;
  decimals: number;
}

// Bad
const token: any = { ... }
```

### React

- Use functional components with hooks
- Keep components small and focused
- Use proper prop types
- Follow React best practices

```typescript
// Good
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export const Button = ({ onClick, children, variant = 'primary' }: ButtonProps) => {
  return (
    <button onClick={onClick} className={`btn-${variant}`}>
      {children}
    </button>
  );
};
```

### Styling

- Use Tailwind CSS utility classes
- Follow existing design patterns
- Support dark mode
- Ensure responsive design

```tsx
// Good
<div className="card">
  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Title</h2>
</div>
```

### File Organization

```
src/
├── components/
│   ├── layout/      # Layout components
│   ├── web3/        # Web3-specific components
│   ├── assets/      # Asset management components
│   └── defi/        # DeFi integration components
├── contexts/        # React contexts
├── hooks/           # Custom hooks
├── pages/           # Page components
├── utils/           # Utility functions
├── constants/       # Constants and configs
└── types/           # TypeScript types
```

## Testing

Currently, the project focuses on build-time type checking and linting. When adding tests:

- Write unit tests for utility functions
- Test edge cases
- Ensure Web3 functionality works on testnets first

## Pull Request Guidelines

### Before Submitting

- [ ] Code builds successfully (`npm run build`)
- [ ] Linting passes (`npm run lint`)
- [ ] Code follows style guidelines
- [ ] Committed .env file is not included
- [ ] Screenshots included for UI changes
- [ ] Documentation updated if needed

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How to test these changes

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code builds without errors
- [ ] Linting passes
- [ ] Tested on multiple wallets
- [ ] Tested on different chains
- [ ] Responsive design verified
```

## Areas for Contribution

We welcome contributions in these areas:

### High Priority
- [ ] Real-time token price integration
- [ ] NFT display and management
- [ ] Transaction history from blockchain
- [ ] DEX integration (Uniswap, PancakeSwap)
- [ ] IPFS backup/restore functionality

### Medium Priority
- [ ] Staking interface
- [ ] Multi-language support
- [ ] Portfolio charts and analytics
- [ ] Gas estimation improvements
- [ ] Custom RPC endpoint configuration

### Documentation
- [ ] Tutorial videos
- [ ] API documentation
- [ ] Component documentation
- [ ] Best practices guide

### Testing
- [ ] Unit tests
- [ ] Integration tests
- [ ] E2E tests with Playwright

## Security

### Reporting Security Issues

**DO NOT** open public issues for security vulnerabilities.

Instead:
1. Email the maintainers privately
2. Include detailed description
3. Provide steps to reproduce
4. Suggest a fix if possible

### Security Best Practices

- Never commit private keys or secrets
- Always validate user input
- Use established libraries for crypto operations
- Keep dependencies updated
- Follow Web3 security best practices

## Questions?

- Open a GitHub Discussion
- Check existing Issues
- Review documentation

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in the README

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing to Digital Crypto Vault! 🎉
