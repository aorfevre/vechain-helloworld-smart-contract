import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

const PRIVATE_KEY = process.env.PRIVATE_KEY || "";

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
      evmVersion: "paris", // VeChain-compatible EVM version
    },
  },
  networks: {
    // VeChain Testnet configuration
    vechainTestnet: {
      url: "https://testnet.rpc.vechain.org/", // Official VeChain testnet RPC
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      chainId: 100010, // VeChain Testnet chain ID
      gas: "auto",
      gasPrice: "auto",
      gasMultiplier: 1,
      timeout: 20000,
    },
    // VeChain Mainnet configuration  
    vechainMainnet: {
      url: "https://mainnet.veblocks.net", // Official VeChain mainnet RPC
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      chainId: 100009, // VeChain Mainnet chain ID
      gas: "auto",
      gasPrice: "auto", 
      gasMultiplier: 1,
      timeout: 20000,
    },
  },
  // Explorer configuration for contract verification
  etherscan: {
    // Note: VeChain explorers don't support standard etherscan API
    // For contract verification, use VeChain's official tools
    // Testnet: https://explore-testnet.vechain.org/
    // Mainnet: https://explore.vechain.org/
  },
};

export default config;
