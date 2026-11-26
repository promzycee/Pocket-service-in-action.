# Pocket Network Agentic Portal: Address Standardization Walkthrough

A complete, practical guide to using the **Address Standardization** service on the Pocket Network Agentic Portal.

## 📋 What's Inside?

- **WALKTHROUGH.md** — Full documentation of the service, how to use it, pricing, and examples
- **SETUP.md** — Step-by-step setup and testing instructions
- **example-usage.ts** — Working TypeScript code to call the service
- **package.json** — Dependencies for running the examples

## 🚀 Quick Start

### 1. Try It in Your Browser (Easiest)

Visit: https://agent.pocket.network/services/address-standardization

Click "Try it" to call the service from your browser wallet.

### 2. Run the Example Code

```bash
# Install dependencies
npm install

# Configure your wallet
cp .env.example .env
# Edit .env and add your WALLET_PRIVATE_KEY

# Run the example
npm run example
```

### 3. Read the Full Guide

```bash
cat WALKTHROUGH.md
```

## 📚 Documentation Structure

| File | Purpose |
|------|---------|
| **WALKTHROUGH.md** | Complete guide to the service (start here) |
| **SETUP.md** | Installation, configuration, and testing steps |
| **example-usage.ts** | Working TypeScript code examples |
| **package.json** | Node.js dependencies |

## 🔑 Key Information

**Service:** Address Standardization  
**URL:** https://agent.pocket.network/services/address-standardization  
**Price:** $0.005 per call  
**Input:** Free-text US postal address  
**Output:** Standardized address with state and ZIP extracted  

### Example

**Input:**
```json
{
  "address": "123 main st, new york, ny 10001"
}
```

**Output:**
```json
{
  "original": "123 main st, new york, ny 10001",
  "standardized": "123 MAIN STREET, NEW YORK",
  "state": "NY",
  "zip": "10001",
  "ruleset": "usps-basic-v1",
  "service": "address-standardization"
}
```

## 💳 Payment & Pricing

- **No subscription** — Pay only per call
- **No account required** — Use your blockchain wallet
- **No API key** — Payment is your credential
- **Multiple networks** — Base (mainnet) or Base Sepolia (testnet)
- **Multiple protocols** — x402 (gasless) or MPP (direct)

## 🏗️ How It Works

1. **Make a request** without payment → Get 402 Payment Required
2. **Sign payment** with your wallet → Create x402 authorization
3. **Retry request** with signature → Service responds with data
4. **You're charged** $0.005 to your wallet address

## 🛠️ Requirements

- **Node.js** 18+
- **A blockchain wallet** (MetaMask, Rabby, Coinbase Wallet, or programmatic)
- **USDC on Base** (mainnet or testnet)
- **TypeScript** (for running examples)

## 📖 Learning Path

1. **New to this?** → Start with [SETUP.md](./SETUP.md)
2. **Want details?** → Read [WALKTHROUGH.md](./WALKTHROUGH.md)
3. **Ready to code?** → Check [example-usage.ts](./example-usage.ts)
4. **Need help?** → See troubleshooting in [SETUP.md](./SETUP.md)

## 🌐 Official Resources

- **Service Page:** https://agent.pocket.network/services/address-standardization
- **All Services:** https://agent.pocket.network/services
- **API Integration Guide:** https://agent.pocket.network/agent-integration
- **OpenAPI Spec:** https://agent.pocket.network/openapi.json
- **Pocket Network Docs:** https://docs.pocket.network/
- **x402 Protocol:** https://www.x402.org/

## 🧪 Testing

### Browser (No Code Required)

1. Go to https://test.agent.pocket.network/services/address-standardization
2. Install MetaMask or similar wallet
3. Add Base Sepolia testnet
4. Get test ETH from faucet
5. Click "Try it" and sign the payment

### Programmatic

```bash
npm install
npm run example
```

This will call the service with your configured wallet.

## ⚠️ Security Notes

- **Never commit `.env`** — Add to `.gitignore`
- **Never hardcode keys** — Use environment variables
- **Use test funds first** — Try Base Sepolia before mainnet
- **Monitor spending** — Each call costs $0.005

## 📊 Real-World Use Cases

- **Data normalization pipelines** — Standardize mailing lists
- **Address comparison** — Deduplicate customer addresses
- **Form validation** — Provide users with standardized feedback
- **Compliance reporting** — Ensure consistent formatting
- **Postal operations** — Prepare addresses for mailing services

## 🤝 Contributing

Found an issue? Want to improve this walkthrough?

1. Check the official docs
2. Test your changes
3. Submit improvements to the Pocket Network community

## 📄 License

MIT — Feel free to use and modify for your own projects.

---

## Next Steps

1. **Review the docs:**
   ```bash
   cat WALKTHROUGH.md
   ```

2. **Set up locally:**
   ```bash
   npm install
   cp .env.example .env
   # Edit .env with your wallet
   npm run example
   ```

3. **Try in browser:**
   https://agent.pocket.network/services/address-standardization

4. **Integrate into your project:**
   - See example-usage.ts for code
   - Use @x402/fetch library
   - Or use MCP server for Claude/Cursor

---

**Questions?** See [SETUP.md](./SETUP.md) troubleshooting section or contact Pocket Network Foundation at directors@pokt.foundation
