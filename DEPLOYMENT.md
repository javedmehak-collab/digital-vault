# Deployment Guide

This guide will help you deploy the Digital Crypto Vault DApp to various hosting platforms.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- A WalletConnect Project ID from [WalletConnect Cloud](https://cloud.walletconnect.com)
- Git installed

## Environment Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/javedmehak-collab/digital-vault.git
   cd digital-vault
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file:**
   ```env
   VITE_WALLETCONNECT_PROJECT_ID=your_actual_project_id_here
   ```

   Get your WalletConnect Project ID:
   - Go to https://cloud.walletconnect.com
   - Create a new project
   - Copy the Project ID

5. **Test locally:**
   ```bash
   npm run dev
   ```

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist` directory.

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel offers the best DX for React/Vite apps with automatic deployments.

**Via Vercel CLI:**

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts and add environment variable:
   - Go to your project settings on Vercel dashboard
   - Add `VITE_WALLETCONNECT_PROJECT_ID` in Environment Variables
   - Redeploy

**Via GitHub:**

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Add environment variable: `VITE_WALLETCONNECT_PROJECT_ID`
5. Click "Deploy"

### Option 2: Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Deploy:
   ```bash
   netlify deploy --prod
   ```

4. Add environment variables in Netlify dashboard:
   - Go to Site settings > Environment variables
   - Add `VITE_WALLETCONNECT_PROJECT_ID`

**Via GitHub:**

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" > "Import an existing project"
3. Connect to GitHub and select your repository
4. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Add environment variable in Site settings
6. Click "Deploy site"

### Option 3: GitHub Pages

1. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```

2. Update `package.json`:
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. Update `vite.config.ts` to set base path:
   ```typescript
   export default defineConfig({
     base: '/digital-vault/',
     plugins: [react()],
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages:
   - Go to repository Settings > Pages
   - Source: gh-pages branch
   - Click Save

### Option 4: IPFS (Decentralized Hosting)

For a truly decentralized deployment:

1. Install IPFS desktop or use Pinata/Web3.Storage

**Using Pinata:**

1. Build the app:
   ```bash
   npm run build
   ```

2. Go to [pinata.cloud](https://pinata.cloud)
3. Upload the `dist` folder
4. Get the IPFS hash (CID)
5. Access via: `https://gateway.pinata.cloud/ipfs/YOUR_CID`

**Using Fleek:**

1. Go to [fleek.co](https://fleek.co)
2. Create account and new site
3. Connect GitHub repository
4. Configure build settings
5. Deploy automatically to IPFS

### Option 5: Traditional Hosting (AWS S3, DigitalOcean, etc.)

1. Build the project:
   ```bash
   npm run build
   ```

2. Upload `dist` folder contents to your hosting:
   - AWS S3 with CloudFront
   - DigitalOcean Spaces
   - Any static file hosting

3. Configure web server to serve `index.html` for all routes (for React Router)

## Custom Domain Setup

### Vercel/Netlify
1. Go to project settings > Domains
2. Add your custom domain
3. Update DNS records as instructed

### IPFS via DNSLink
1. Add TXT record to your domain:
   ```
   _dnslink.yourdomain.com TXT "dnslink=/ipfs/YOUR_CID"
   ```
2. Access via `https://yourdomain.com.ipns.dweb.link`

## Post-Deployment Checklist

- [ ] Verify wallet connection works
- [ ] Test on multiple networks (Ethereum, Polygon, etc.)
- [ ] Check responsive design on mobile
- [ ] Verify theme toggle works
- [ ] Test all navigation routes
- [ ] Check console for errors
- [ ] Verify environment variables are set
- [ ] Test with different wallets (MetaMask, WalletConnect)

## Troubleshooting

### Wallet Connection Not Working

**Issue:** "Failed to fetch remote project configuration"

**Solution:**
- Verify your WalletConnect Project ID is correct
- Check that the environment variable is properly set
- Redeploy with the correct configuration

### Build Fails

**Issue:** TypeScript errors

**Solution:**
```bash
npm run lint
npm run build
```

Fix any type errors before deploying.

### Routes Not Working (404)

**Solution:**
Configure your hosting to serve `index.html` for all routes:

**Netlify** - Create `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Vercel** - Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

## Security Notes

- Never commit `.env` file to version control
- Keep your WalletConnect Project ID secure
- Use HTTPS for production deployments
- Enable security headers on your hosting platform

## Monitoring

Consider adding:
- Google Analytics or similar for usage tracking
- Error monitoring (Sentry, LogRocket)
- Performance monitoring (Web Vitals)

## Updates

To update your deployment:

1. Make changes locally
2. Test: `npm run dev`
3. Build: `npm run build`
4. Commit and push to GitHub
5. Most platforms auto-deploy on push

## Support

For issues or questions:
- Check GitHub Issues
- Review documentation
- Contact the development team

---

**Remember:** Always test thoroughly before deploying to production!
