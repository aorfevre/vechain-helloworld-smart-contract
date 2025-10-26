import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const DEPLOYED_ADDRESS = process.env.DEPLOYED_ADDRESS;
  
  if (!DEPLOYED_ADDRESS) {
    console.error("❌ Error: DEPLOYED_ADDRESS not found in environment variables");
    console.log("💡 Please add DEPLOYED_ADDRESS=your_contract_address to your .env file");
    process.exit(1);
  }

  console.log("📖 Reading greeting from deployed contract...");
  console.log(`📍 Contract Address: ${DEPLOYED_ADDRESS}`);

  try {
    // Get the contract instance
    const helloWorld = await ethers.getContractAt("HelloWorld", DEPLOYED_ADDRESS);
    
    // Get network information
    const network = await ethers.provider.getNetwork();
    console.log(`🌐 Network: ${network.name} (Chain ID: ${network.chainId})`);
    
    // Call the greet function
    console.log("⏳ Calling greet() function...");
    const greeting = await helloWorld.greet();
    
    console.log("✅ Success!");
    console.log(`📝 Current Greeting: "${greeting}"`);
    
    // Display explorer link
    if (network.chainId === 100010n) {
      console.log(`🔍 View contract on VeChain Testnet Explorer: https://explore-testnet.vechain.org/accounts/${DEPLOYED_ADDRESS}`);
    } else if (network.chainId === 100009n) {
      console.log(`🔍 View contract on VeChain Mainnet Explorer: https://explore.vechain.org/accounts/${DEPLOYED_ADDRESS}`);
    }
    
  } catch (error) {
    console.error("❌ Failed to read greeting:");
    if (error instanceof Error) {
      if (error.message.includes("call revert exception")) {
        console.error("   The contract may not be deployed at this address or may not be a HelloWorld contract");
      } else if (error.message.includes("network")) {
        console.error("   Network connection issue. Please check your network configuration");
      } else {
        console.error(`   ${error.message}`);
      }
    } else {
      console.error(error);
    }
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Script failed:");
    console.error(error);
    process.exit(1);
  });
