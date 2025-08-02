import type { AppProps } from "next/app";
import '@rainbow-me/rainbowkit/styles.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiConfig } from 'wagmi';
import { RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { wagmiConfig, chains } from '../config/wagmi';
import "../styles/globals.css";
import theme from '../styles/theme';
import { ThemeProvider } from "@emotion/react";
import { ResponsiveDrawer } from "../components";
import { WalletConnectionContextProvider } from "../context/WalletConnectionContext";
import { ContractContextProvider } from "../context/ContractContext";

const queryClient = new QueryClient();

const MyApp = ({ Component, pageProps }: AppProps) => {
  return (
    <WagmiConfig config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider chains={chains}>
          <ThemeProvider theme={theme}>
            <WalletConnectionContextProvider>
              <ContractContextProvider>
                <ResponsiveDrawer>
                  <Component {...pageProps} />
                </ResponsiveDrawer>
              </ContractContextProvider>
            </WalletConnectionContextProvider>
          </ThemeProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiConfig>
  );
};

export default MyApp;
