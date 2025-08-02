import { Box } from "@mui/material";
import type { NextPage } from "next";
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Campaigns } from "../components";
import { useWalletConnection } from "../context/WalletConnectionContext";

const Home: NextPage = () => {
  const { isWalletConnected } = useWalletConnection();

  if (!isWalletConnected) {
    return (
      <Box sx={{ 
        width: '100%', 
        height: "100vh", 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        p: 0 
      }}>
        <ConnectButton />
      </Box>
    );
  } else {
    return <Campaigns />;
  }
};

export default Home;
