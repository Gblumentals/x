import React, { ReactNode, createContext, useEffect, useState, useContext } from "react";
import { useAccount, useContractRead, useContractWrite, usePrepareContractWrite } from 'wagmi';
import { BigNumber, ethers } from "ethers";

export const ContractContext = createContext({});

interface ChildrenType {
  children: ReactNode;
}

// Contract ABI - you'll need to add your actual contract ABI here
const CONTRACT_ABI = [
  {
    "inputs": [
      {"internalType": "address", "name": "_owner", "type": "address"},
      {"internalType": "string", "name": "_title", "type": "string"},
      {"internalType": "string", "name": "_description", "type": "string"},
      {"internalType": "uint256", "name": "_target", "type": "uint256"},
      {"internalType": "uint256", "name": "_deadline", "type": "uint256"},
      {"internalType": "string", "name": "_image", "type": "string"}
    ],
    "name": "createCampaign",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "_id", "type": "uint256"}],
    "name": "donateToCampaign",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getCampaigns",
    "outputs": [],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "_id", "type": "uint256"}],
    "name": "getDonators",
    "outputs": [
      {"internalType": "address[]", "name": "", "type": "address[]"},
      {"internalType": "uint256[]", "name": "", "type": "uint256[]"}
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

export const ContractContextProvider = ({ children }: ChildrenType) => {
  const { address: _owner } = useAccount();
  const [campaignId, setCampaignId] = useState('');
  const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_KEY as `0x${string}`;
  const [donationData, setDonationData] = useState([]);
  const [userCampaign, setUserCampaign] = useState([]);

  // Read all campaigns
  const { data: allCampaignsData, isLoading: isCampaignDataLoading } = useContractRead({
    address: contractAddress,
    abi: CONTRACT_ABI,
    functionName: 'getCampaigns',
  });

  // Get donators
  const { data: donatorsData, isLoading: isDonatorsDataLoading } = useContractRead({
    address: contractAddress,
    abi: CONTRACT_ABI,
    functionName: 'getDonators',
    args: [campaignId],
    enabled: !!campaignId,
  });

  // Create campaign
  const { config: createCampaignConfig } = usePrepareContractWrite({
    address: contractAddress,
    abi: CONTRACT_ABI,
    functionName: 'createCampaign',
  });

  const { write: createCampaignWrite, isLoading: isCreateCampaignLoading } = useContractWrite(createCampaignConfig);

  const createCampaignCall = async (
    _title: string,
    _description: string,
    _target: string,
    _deadline: any,
    _image: string
  ) => {
    try {
      const target = ethers.utils.parseEther(_target.toString());
      if (createCampaignWrite) {
        createCampaignWrite({
          args: [_owner, _title, _description, target, new Date(_deadline).getTime(), _image]
        });
      }
    } catch (error) {
      console.error("contract Create Campaign failure", error);
    }
  };

  // Donate to campaign
  const { config: donateConfig } = usePrepareContractWrite({
    address: contractAddress,
    abi: CONTRACT_ABI,
    functionName: 'donateToCampaign',
  });

  const { write: donateWrite, isLoading: isDonateLoading } = useContractWrite(donateConfig);

  const donateCampaignCall = async (_id: string, donateAmount: string) => {
    try {
      if (donateWrite) {
        donateWrite({
          args: [_id],
          value: ethers.utils.parseEther(donateAmount.toString()),
        });
      }
    } catch (err) {
      console.error("contract call failure", err);
    }
  };

  useEffect(() => {
    const parsedDonations = [];
    if (donatorsData && Array.isArray(donatorsData) && donatorsData.length >= 2) {
      for (let i = 0; i < donatorsData[0].length; i++) {
        parsedDonations.push({
          donator: donatorsData[0][i],
          donation: ethers.utils.formatEther(donatorsData[1][i].toString())
        });
      }
    }
    setDonationData(parsedDonations);
  }, [donatorsData]);

  useEffect(() => {
    const filteredCampaign = [];
    if (allCampaignsData && Array.isArray(allCampaignsData)) {
      for (let i = 0; i < allCampaignsData.length; i++) {
        if (allCampaignsData[i].owner === _owner) {
          filteredCampaign.push({
            id: i,
            data: allCampaignsData[i]
          });
        }
      }
    }
    setUserCampaign(filteredCampaign);
  }, [allCampaignsData, _owner]);

  return (
    <ContractContext.Provider value={{
      createCampaignCall,
      isCreateCampaignLoading,
      donateCampaignCall,
      isDonateLoading,
      isCampaignDataLoading,
      allCampaignsData,
      setCampaignId,
      isDonatorsDataLoading,
      donationData,
      userCampaign
    }}>
      {children}
    </ContractContext.Provider>
  );
};
