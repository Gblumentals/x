# Wagmi Integration Migration

This project has been migrated from Thirdweb to Wagmi for wallet integration. Here's what has been changed and how to use it:

## Changes Made

### 1. Dependencies Updated
- Removed: `@thirdweb-dev/react`, `@thirdweb-dev/chains`
- Added: `wagmi`, `@rainbow-me/rainbowkit`, `@tanstack/react-query`, `viem`

### 2. Configuration
- Created `config/wagmi.ts` with Wagmi configuration
- Configured for Sepolia testnet
- Uses RainbowKit for wallet UI

### 3. Context Updates
- **WalletConnectionContext**: Now uses wagmi hooks (`useAccount`, `useConnect`, `useDisconnect`)
- **ContractContext**: Uses wagmi contract hooks (`useContractRead`, `useContractWrite`)

### 4. Component Updates
- **_app.tsx**: Wrapped with `WagmiConfig`, `QueryClientProvider`, and `RainbowKitProvider`
- **index.tsx**: Uses RainbowKit's `ConnectButton` instead of Thirdweb's `ConnectWallet`
- **ResponsiveDrawer.tsx**: Updated to use new wallet context
- **profile.tsx**: Updated to use new wallet context

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Make sure you have the following environment variable set:
```
NEXT_PUBLIC_CONTRACT_KEY=your_contract_address_here
```

### 3. WalletConnect Project ID (Optional)
For better wallet support, get a project ID from [WalletConnect Cloud](https://cloud.walletconnect.com/) and update it in `config/wagmi.ts`:
```typescript
const { connectors } = getDefaultWallets({
  appName: 'Crowdfunding Demo',
  projectId: 'YOUR_WALLETCONNECT_PROJECT_ID', // Replace this
  chains,
});
```

### 4. Contract ABI
Update the `CONTRACT_ABI` in `context/ContractContext.tsx` with your actual contract ABI.

## Key Features

### Wallet Connection
- Uses RainbowKit for beautiful wallet connection UI
- Supports multiple wallets (MetaMask, WalletConnect, Coinbase Wallet, etc.)
- Auto-reconnection on page refresh

### Contract Interaction
- Type-safe contract interactions with wagmi
- Automatic transaction state management
- Built-in error handling

### Network Support
- Currently configured for Sepolia testnet
- Easy to add more networks in `config/wagmi.ts`

## Usage Examples

### Connect Wallet
```typescript
import { useWalletConnection } from '../context/WalletConnectionContext';

const { isWalletConnected, address, connect, disconnect } = useWalletConnection();
```

### Contract Interaction
```typescript
import { useContext } from 'react';
import { ContractContext } from '../context/ContractContext';

const {
  createCampaignCall,
  donateCampaignCall,
  allCampaignsData,
  isCreateCampaignLoading
} = useContext(ContractContext);
```

## Migration Benefits

1. **Better TypeScript Support**: Wagmi provides excellent TypeScript support
2. **More Wallet Options**: RainbowKit supports many more wallets
3. **Better Performance**: More efficient re-renders and caching
4. **Active Development**: Wagmi is actively maintained and updated
5. **Better Error Handling**: More granular error states and handling
6. **Future-Proof**: Built on modern web3 standards

## Troubleshooting

### Common Issues
1. **Module not found errors**: Run `npm install` to install dependencies
2. **Contract not working**: Ensure `NEXT_PUBLIC_CONTRACT_KEY` is set correctly
3. **Wallet not connecting**: Check that you're on the correct network (Sepolia)

### Development
```bash
npm run dev
```

The application will start on `http://localhost:3000`
