# VeChain HelloWorld Hardhat Project

A simple demonstration of deploying a "HelloWorld" smart contract on the VeChain blockchain using Hardhat. This project showcases VeChain's EVM compatibility and provides a foundation for more complex VeChain dApp development.

## 🚀 Quickstart

### Prerequisites

- Node.js 18+ 
- npm or yarn
- A VeChain wallet with some VTHO tokens (for testnet)

### 1. Installation

```bash
# Clone or create the project
mkdir vechain-helloworld
cd vechain-helloworld

# Install dependencies
npm install -D hardhat @nomicfoundation/hardhat-toolbox dotenv
npm install dotenv

# Initialize Hardhat (if not already done)
npx hardhat init
```

### 2. Environment Setup

```bash
# Copy the environment template
cp env.sample .env

# Edit .env with your values
nano .env
```

Add your private key and optional configuration:

```env
PRIVATE_KEY=your_private_key_here
GREETING=Hello, VeChain!
DEPLOYED_ADDRESS=your_deployed_contract_address_here
```

⚠️ **Security Note**: Never commit your `.env` file or private keys to version control.

### 3. Compile and Deploy

```bash
# Compile contracts
npm run build

# Deploy to VeChain Testnet
npm run deploy:testnet

# Deploy to VeChain Mainnet (use with caution)
npm run deploy:mainnet
```

### 4. Interact with Contract

```bash
# Read the greeting from deployed contract
npm run greet:testnet
npm run greet:mainnet
```

## 📋 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Compile Solidity contracts |
| `npm run deploy:testnet` | Deploy to VeChain Testnet |
| `npm run deploy:mainnet` | Deploy to VeChain Mainnet |
| `npm run greet:testnet` | Read greeting from testnet contract |
| `npm run greet:mainnet` | Read greeting from mainnet contract |
| `npm test` | Run test suite |

## 🌐 VeChain Network Configuration

This project is configured for VeChain's networks:

### Testnet
- **RPC URL**: `https://sync-testnet.vechain.org`
- **Chain ID**: `100010`
- **Explorer**: [explore-testnet.vechain.org](https://explore-testnet.vechain.org/)
- **Faucet**: Available for VTHO tokens

### Mainnet  
- **RPC URL**: `https://sync-mainnet.vechain.org`
- **Chain ID**: `100009`
- **Explorer**: [explore.vechain.org](https://explore.vechain.org/)

## 💰 Funding Your Account

### Testnet
1. Visit the [VeChain Testnet Faucet](https://faucet.vechain.org/)
2. Connect your wallet or enter your address
3. Request VTHO tokens for testing

### Mainnet
- Purchase VET tokens from exchanges
- VET tokens generate VTHO over time for transaction fees
- Or use fee delegation services (see below)

## 🔧 VeChain-Specific Features

### Fee Delegation
VeChain supports fee delegation, allowing third parties to sponsor transaction fees. This is particularly useful for dApps that want to provide gasless transactions for users.

**Example fee delegation setup:**
```typescript
// In your deployment script
const tx = await contract.setGreeting("Hello!", {
  gasPayer: "0x...", // Address that pays for gas
  // ... other options
});
```

**Resources:**
- [VeChain Fee Delegation Guide](https://docs.vechain.org/developer-resources/transaction-features/fee-delegation)
- [VeChain SDK Documentation](https://docs.vechain.org/developer-resources/sdk)

### RPC Compatibility
VeChain's native nodes use a REST interface, but community RPC proxies provide JSON-RPC compatibility for tools like Hardhat:

- **Community RPCs**: `sync-testnet.vechain.org`, `sync-mainnet.vechain.org`
- **Official Documentation**: [VeChain Developer Resources](https://docs.vechain.org/developer-resources)

## 🏗️ Project Structure

```
vechain-helloworld/
├── contracts/
│   └── HelloWorld.sol          # Main contract
├── scripts/
│   ├── deploy.ts              # Deployment script
│   └── read-greet.ts          # Contract interaction script
├── test/
│   └── HelloWorld.test.ts     # Test suite
├── hardhat.config.ts          # Hardhat configuration
├── package.json               # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── .gitignore                # Git ignore rules
├── env.sample                # Environment template
└── README.md                 # This file
```

## 🔍 Contract Details

### HelloWorld.sol
A simple contract with:
- **Constructor**: Sets initial greeting message
- **greet()**: Returns current greeting (view function)
- **setGreeting()**: Updates greeting message

**Key Features:**
- Solidity ^0.8.20 compatibility
- NatSpec documentation
- Gas-optimized with calldata parameters
- EVM version 'paris' for VeChain compatibility

## 🧪 Testing

Run the test suite:

```bash
npm test
```

Tests cover:
- Initial greeting setting
- Greeting updates
- Edge cases (empty strings)

## 🚨 Important Notes

### Security
- ⚠️ **Never commit private keys** to version control
- 🔒 Use environment variables for sensitive data
- 🧪 Always test on testnet before mainnet deployment

### VeChain Specifics
- 📡 VeChain uses VTHO for transaction fees (not ETH)
- 🔗 Chain IDs: Testnet (100010), Mainnet (100009)
- 🌐 RPC endpoints are community-maintained proxies
- 📊 Use VeChain explorers for transaction verification

### Gas Optimization
- VeChain's gas model is similar to Ethereum
- Use `calldata` for function parameters when possible
- Consider fee delegation for user-friendly dApps

## 📚 Additional Resources

- [VeChain Academy](https://academy.vechain.org/) - Learning resources
- [VeChain Developer Docs](https://docs.vechain.org/) - Official documentation  
- [VeChain Explorer](https://explore.vechain.org/) - Blockchain explorer
- [VeChain SDK](https://docs.vechain.org/developer-resources/sdk) - Development tools

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

---

**Happy building on VeChain! 🚀**
# vechain-helloworld-smart-contract
