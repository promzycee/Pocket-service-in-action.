# Setup Guide: Pocket Network Address Standardization Service

## Quick Start

This guide walks you through testing the Address Standardization service on the Pocket Network Agentic Portal.

---

## Prerequisites

### 1. Required Software

- **Node.js** 18+ ([download](https://nodejs.org/))
- **npm** 8+ (comes with Node.js)
- **TypeScript** knowledge (optional, but recommended)
- **Git** (optional, for cloning examples)

### 2. Blockchain Requirements

To actually call the service and pay for it, you need:

#### For Testnet Testing (Recommended First)

1. **A Wallet**
   - MetaMask (browser)
   - Rabby Wallet (browser)
   - Coinbase Wallet (browser)
   - Ethers.js (programmatically)

2. **Test Network Access**
   - Add Base Sepolia testnet to your wallet
   - Network ID: `eip155:84532`
   - RPC: `https://sepolia.base.org`

3. **Test Funds**
   - Get testnet ETH from a faucet: https://sepoliafaucet.com/
   - Bridge to Base Sepolia if needed
   - Get test USDC from Faucet or swap

#### For Production (Real Calls)

1. **Real Wallet**
   - Any standard Ethereum wallet (MetaMask, etc.)
   - Configured for Base mainnet

2. **Real Funds**
   - USDC on Base mainnet (eip155:8453)
   - Start with $0.10 for 20 test calls

---

## Installation

### 1. Clone or Download This Project

```bash
git clone <repository-url> pocketnetwork-walkthrough
cd pocketnetwork-walkthrough
```

### 2. Install Dependencies

```bash
npm install
```

This installs:
- `@x402/fetch` — HTTP client with payment support
- `@x402/evm` — x402 payment signer for Ethereum
- `ethers` — Ethereum library

### 3. Configure Your Wallet

Create a `.env` file in the project root:

```bash
cp .env.example .env
# or manually create .env
```

Add your wallet private key:

```
WALLET_PRIVATE_KEY=0x<your-private-key>
```

**Security Warning:** Never commit `.env` to version control. Add it to `.gitignore`:

```bash
echo ".env" >> .gitignore
```

---

## Testing: Step-by-Step

### Step 1: Understand the Service

Read the walkthrough:

```bash
cat WALKTHROUGH.md
```

Key points:
- Service normalizes US postal addresses
- Costs $0.005 per call
- Requires x402 or MPP payment
- No subscription, no account needed

### Step 2: Try on Testnet First

#### Option A: Browser-Based (Easiest for First-Time)

1. Visit https://test.agent.pocket.network/services/address-standardization
2. Click "Try it"
3. Install MetaMask if you haven't already
4. Add Base Sepolia testnet to MetaMask:
   - Network Name: Base Sepolia
   - RPC URL: https://sepolia.base.org
   - Chain ID: 84532
   - Currency: ETH
5. Get test ETH from https://sepoliafaucet.com/
6. Click "Try it" again on the service page
7. Sign the payment with your wallet
8. See the response!

#### Option B: Programmatic (Recommended)

1. Get testnet USDC balance:

```bash
npm run example
```

This will:
- Read your wallet private key from `.env`
- Connect to Base Sepolia testnet
- Call the service
- Display the standardized address

### Step 3: Verify the Response

Expected output:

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

### Step 4: Try More Addresses

Edit `example-usage.ts` and add your own test addresses to the `testAddresses` array:

```typescript
const testAddresses = [
  "your address here",
  "another address",
];
```

Then run:

```bash
npm run example
```

### Step 5: Move to Production

Once confident, switch to the production endpoint:

1. Update wallet to have real USDC on Base (eip155:8453)
2. Change RPC URL from testnet to production:

```typescript
const provider = new ethers.JsonRpcProvider(
  "https://mainnet.base.org"
);
```

3. Run with production private key:

```bash
npm run example
```

---

## Troubleshooting

### "WALLET_PRIVATE_KEY not set"

**Solution:** Create `.env` file with your wallet's private key:

```
WALLET_PRIVATE_KEY=0x...
```

### "No balance" or "Insufficient balance"

**Solution:** 
- For testnet: Get test ETH from https://sepoliafaucet.com/
- For production: Deposit USDC to your wallet on Base

### "PAYMENT_SIGNATURE not valid"

**Solution:** Ensure your wallet has enough gas and balance to sign payments. Try again.

### "Service not serving"

**Solution:** Check status at https://agent.pocket.network/status or try again in a moment.

### "Invalid address format"

**Solution:** The service doesn't reject bad addresses—it just normalizes what it can. Try with a standard US address format.

---

## Running Tests

### Unit Tests (Optional)

If you add tests to `example-usage.ts`:

```bash
npm run build
npm run example
```

### Live Integration Tests

The `example-usage.ts` file doubles as an integration test:

```bash
# Testnet (requires test USDC)
npm run example

# Or with TypeScript watch mode (auto-rerun on changes)
npm run dev
```

---

## Project Structure

```
pocketnetwork-walkthrough/
├── WALKTHROUGH.md          # Main documentation (read this first!)
├── SETUP.md                # This file
├── package.json            # Node.js dependencies
├── example-usage.ts        # Working code example
├── .env.example            # Template for environment variables
├── README.md               # Quick overview
└── tsconfig.json           # TypeScript configuration
```

---

## Next Steps

After completing this setup:

1. **Understand the Protocol:** Read https://www.x402.org/
2. **Explore Other Services:** Visit https://agent.pocket.network/services
3. **Build an Agent:** Use the MCP server to integrate with Claude or Cursor
4. **Deploy to Production:** Use real USDC on Base mainnet
5. **Contribute:** Share your integration on GitHub

---

## Support

### Documentation

- **Official Walkthrough:** See `WALKTHROUGH.md`
- **Integration Guide:** https://agent.pocket.network/agent-integration
- **OpenAPI Spec:** https://agent.pocket.network/openapi.json
- **x402 Protocol:** https://www.x402.org/

### Community

- **Pocket Network Docs:** https://docs.pocket.network/
- **GitHub Issues:** https://github.com/pokt-network/

### Paid Support

Contact Pocket Network Foundation:
- Email: directors@pokt.foundation
- Website: https://pocket.network

---

## Security Considerations

### Private Key Management

- **Never** commit `.env` to version control
- **Never** share your private key
- **Never** hardcode keys in source code
- Use environment variables or secure vaults (1Password, HashiCorp Vault, etc.)

### In Production

- Use a dedicated wallet for API payments
- Limit funding to what you need
- Monitor gas prices and payment history
- Consider rate limiting your own application

---

## Costs

| Activity | Cost | Note |
|----------|------|------|
| Each call | $0.005 | 200 calls = $1.00 |
| Failed call | Free | No charge if service errors |
| Testnet | Free | Use Base Sepolia for testing |
| Gas (x402) | Minimal | Usually covered by provider |

---

## Example Walkthrough Output

When you run `npm run example`, you'll see:

```
=== Pocket Network Address Standardization Service ===

Processing addresses...

Processing: 123 main st, new york, ny 10001
Result: {
  original: '123 main st, new york, ny 10001',
  standardized: '123 MAIN STREET, NEW YORK',
  state: 'NY',
  zip: '10001',
  ruleset: 'usps-basic-v1',
  service: 'address-standardization'
}

...

=== Summary ===
Total requests: 4
Successful: 4
Failed: 0
Total cost: $0.02

=== Results ===
[ ... detailed JSON output ... ]
```

---

## Extending the Example

### Add More Services

The portal has 121 services. To call others:

1. Find service ID at https://agent.pocket.network/services
2. Update endpoint URL
3. Update request body schema
4. Update parsing logic

### Add Logging

```typescript
console.log(`Paid for call to ${address}`);
console.log(`Transaction hash: ${txHash}`);
```

### Add Error Handling

```typescript
try {
  const result = await standardizeAddress(address);
} catch (error) {
  if (error.message.includes("402")) {
    // Handle payment errors
  } else if (error.message.includes("400")) {
    // Handle malformed request
  }
}
```

---

**Ready to test?** Start with the browser-based approach at https://test.agent.pocket.network/services/address-standardization, then follow up with `npm run example`.
