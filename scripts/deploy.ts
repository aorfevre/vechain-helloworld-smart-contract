import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  console.log("🚀 Starting HelloWorld contract deployment...");
  
  // Get the greeting from environment variable or use default
  const greeting = process.env.GREETING || "Hello, VeChain!";
  console.log(`📝 Using greeting: "${greeting}"`);

  // Get the contract factory
  const HelloWorld = await ethers.getContractFactory("HelloWorld");
  
  // Deploy the contract
  console.log("⏳ Deploying contract...");
  const helloWorld = await HelloWorld.deploy(greeting);
  
  // Wait for deployment to complete
  await helloWorld.waitForDeployment();
  
  // Get deployment information
  const contractAddress = await helloWorld.getAddress();
  const network = await ethers.provider.getNetwork();
  
  console.log("✅ Deployment successful!");
  console.log("📊 Deployment Details:");
  console.log(`   Network: ${network.name} (Chain ID: ${network.chainId})`);
  console.log(`   Contract Address: ${contractAddress}`);
  
  // Call the greet function to verify deployment
  try {
    const currentGreeting = await helloWorld.greet();
    console.log(`   Current Greeting: "${currentGreeting}"`);
  } catch (error) {
    console.log("   ⚠️  Could not read greeting (contract may still be processing)");
  }
  
  // Display explorer links
  if (network.chainId === 100010n) {
    console.log(`🔍 View on VeChain Testnet Explorer: https://explore-testnet.vechain.org/transactions/${contractAddress}`);
  } else if (network.chainId === 100009n) {
    console.log(`🔍 View on VeChain Mainnet Explorer: https://explore.vechain.org/transactions/${contractAddress}`);
  }
  
  console.log("\n💡 Next steps:");
  console.log("   1. Save the contract address to your .env file as DEPLOYED_ADDRESS");
  console.log("   2. Run 'npm run greet:testnet' to read the greeting");
  console.log("   3. Use the explorer links above to view your contract");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:");
    console.error(error);
    process.exit(1);
  });
