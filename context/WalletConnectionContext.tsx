import { createContext, useContext, ReactNode } from "react";
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { useConnectModal } from '@rainbow-me/rainbowkit';

interface WalletConnectionContextType {
  isWalletConnected: boolean;
  address: string | undefined;
  connect: () => void;
  disconnect: () => void;
  isConnecting: boolean;
}

interface ChildrenType {
  children: ReactNode;
}

export const WalletConnectionContext = createContext<WalletConnectionContextType>({
  isWalletConnected: false,
  address: undefined,
  connect: () => {},
  disconnect: () => {},
  isConnecting: false,
});

export const WalletConnectionContextProvider = ({ children }: ChildrenType) => {
  const { address, isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  const { disconnect } = useDisconnect();
  const { isLoading: isConnecting } = useConnect();

  const connect = () => {
    if (openConnectModal) {
      openConnectModal();
    }
  };

  const contextValue: WalletConnectionContextType = {
    isWalletConnected: isConnected,
    address,
    connect,
    disconnect,
    isConnecting,
  };

  return (
    <WalletConnectionContext.Provider value={contextValue}>
      {children}
    </WalletConnectionContext.Provider>
  );
};

export const useWalletConnection = () => {
  const context = useContext(WalletConnectionContext);
  if (!context) {
    throw new Error('useWalletConnection must be used within a WalletConnectionContextProvider');
  }
  return context;
};
