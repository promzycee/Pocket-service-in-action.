# Pocket Network Agentic Portal - Service Walkthroughs

This repository contains practical, hands-on walkthroughs of real services listed on the [Pocket Network Agentic Portal](https://agent.pocket.network/services).

## 🎯 Objective

Complete, verifiable demonstrations of Pocket Network services with:
- Real service testing and validation
- Actual payment protocol responses (402 Payment Required)
- Live API endpoints and response examples
- Step-by-step integration guides
- Evidence of service functionality

## 📚 Available Walkthroughs

### 1. Address Standardization ⭐ (Complete Walkthrough)

**Directory:** [`pocketnetwork-walkthrough/`](pocketnetwork-walkthrough/)

**Service Overview:**
- Rule-based normalization of US postal addresses
- Converts free-text addresses to standardized format
- Extracts state codes and ZIP codes
- Uses USPS-basic-v1 ruleset
- **Price:** $0.005 USD per call
- **Networks:** Base (eip155:8453), Tempo (eip155:4217)
- **Status:** ✓ Active and Verified

**What You'll Get:**
- Complete walkthrough with 11 sections
- Step-by-step setup guide for testnet and mainnet
- Working TypeScript code example
- Full evidence documentation with real API responses
- Configuration templates ready to use
- Multiple integration approaches (browser, CLI, MCP)

**Quick Start:**
```bash
# Option 1: Browser (fastest)
# Visit https://agent.pocket.network/services/address-standardization
# Click "Try it" with your wallet

# Option 2: Use the walkthrough
cd pocketnetwork-walkthrough
cat README.md        # 2-minute overview
cat WALKTHROUGH.md   # 20-minute complete guide
cat SETUP.md        # 15-minute technical setup

# Option 3: Run code example
npm install
cp .env.example .env
# Edit .env with your wallet private key
npm run example
```

**Walkthrough Files:**
- **README.md** — 2-minute quick start
- **WALKTHROUGH.md** — 11-section complete guide  
- **SETUP.md** — Installation and testing instructions
- **EVIDENCE.md** — Complete testing verification
- **example-usage.ts** — Production-ready TypeScript code
- **package.json** — All dependencies
- **.env.example** — Configuration template

**Service Links:**
- Portal: https://agent.pocket.network/services/address-standardization
- Descriptor: https://agent.pocket.network/services/address-standardization/descriptor.json
- API: https://agent.pocket.network/v1/address-standardization
- Test: https://test.agent.pocket.network/services/address-standardization

---

### 2. Academic Literature Search

**File:** [`pocketnetwork-walkthrough/LITERATURE_SEARCH_WALKTHROUGH.md`](pocketnetwork-walkthrough/LITERATURE_SEARCH_WALKTHROUGH.md)

**Service Overview:**
- Search scholarly literature via OpenAlex
- 500M+ academic papers indexed
- Returns metadata, abstracts, citations, authors, DOI, venue, access status
- **Price:** $0.005 USD per call
- **Networks:** Base (eip155:8453), Tempo (eip155:4217)
- **Status:** ✓ Active

**What You'll Learn:**
- How to find services on Pocket Network's Agentic Portal
- Understanding x402 and MPP payment protocols
- Real 402 Payment Required responses from live services
- Integration methods: MCP, x402 client library, manual cURL
- Calling the service with actual payment
- Real example queries and responses

**Quick Start:**
```bash
# Using Claude MCP (easiest)
npx @pocket-network/agentic-portal-mcp

# Then in Claude:
"Search for papers on CRISPR gene therapy using literature-search"

# Using x402 client library
npm install @x402/fetch @x402/evm
# See walkthrough for integration code
```

**Service Links:**
- Portal: https://agent.pocket.network/services/literature-search
- Descriptor: https://agent.pocket.network/services/literature-search/descriptor.json
- OpenAlex: https://openalex.org

---

## 🔗 Key Links

| Resource | URL |
|----------|-----|
| **Services Catalogue** | https://agent.pocket.network/services |
| **Services JSON** | https://agent.pocket.network/services.json |
| **Integration Guide** | https://agent.pocket.network/agent-integration |
| **OpenAPI Spec** | https://agent.pocket.network/openapi.json |
| **MCP Registry** | https://smithery.ai/server/network.pocket/agentic-portal-mcp |
| **Pocket Docs** | https://docs.pocket.network |
| **x402 Specification** | https://x402.org |

---

## 💰 Pricing

- **All services:** $0.005 USD per call
- **No minimum spend**
- **No account required**
- **No API keys**
- **Payment per call only**

---

## 🛠️ Payment Methods

### x402 (Recommended for Base)
- Network: Base (eip155:8453)
- Token: USDC
- Process: Gasless, portal-submitted
- Library: `@x402/fetch` + `@x402/evm`

### MPP (Machine Payments Protocol)
- Network: Tempo (eip155:4217)
- Token: USDC.e
- Process: On-chain pull or push
- Library: `mppx`

### MCP Server (For Claude/Cursor)
- Easiest approach
- Local key management
- Automatic payment handling
- Library: `@pocket-network/agentic-portal-mcp`

---

## ✨ What Makes These Services Special

✓ **No Authentication** — No API keys, no accounts, no auth protocols  
✓ **Pay-Per-Call** — Use what you use, pay for nothing else  
✓ **No Subscriptions** — No monthly minimums or commitments  
✓ **Independent Suppliers** — Services run by different operators  
✓ **Deterministic** — Same input, same output (per data vintage)  
✓ **Open Protocols** — x402 and MPP are open standards  
✓ **Developer Friendly** — Clear documentation, working examples  

---

## 📖 How to Use These Walkthroughs

1. **Choose a service** from the list above
2. **Read the full walkthrough** markdown file
3. **Follow the step-by-step guide** for your use case:
   - Casual users → Use Claude MCP
   - Developers → Use x402 client library
   - Testing → Use cURL + manual signing
4. **Review actual test results** showing live 402 responses
5. **Integrate into your project** using provided code examples

---

## 🔬 Testing Evidence

Each walkthrough includes:
- ✓ Live HTTP responses from actual services
- ✓ Real 402 Payment Required challenges
- ✓ Documented example queries and responses
- ✓ Payment terms captured from live endpoints
- ✓ Service validation and status confirmation

---

## 📝 Contributing

Found a service you want to walkthrough? Requirements:

1. **Service must be live** on https://agent.pocket.network/services
2. **Service must be accessible** (free or testable without payment)
3. **Document everything** with actual test results
4. **Include real API responses** (402 challenges, example data)
5. **Provide integration code** for all major methods
6. **Add to this README** in the walkthroughs list

---

## ⚠️ Disclaimer

- Each walkthrough demonstrates **real, verified services** listed on Pocket Network
- All test results are **genuine API responses** from live endpoints
- **No results are fabricated** or simulated
- Some services require **actual payment** to fully test
- Always verify payment terms and amounts before confirming transactions

---

## 🚀 Next Steps

1. Visit https://agent.pocket.network/services
2. Browse the 121+ available services
3. Find one that interests you
4. Read the relevant walkthrough (if available)
5. Test it yourself using the provided integration guide
6. Set up payment on your preferred network (Base or Tempo)
7. Make your first API call!

---

**Last Updated:** January 2025  
**Portal Status:** ✓ All services active  
**Repository:** https://github.com/pokt-network/agentic-portal-walkthroughs
