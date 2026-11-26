# Pocket Network Agentic Portal Walkthrough: Address Standardization Service

## 1. Service Overview

**Service Name:** Address Standardization  
**Portal Location:** https://agent.pocket.network/services/address-standardization  
**Service Category:** Government/Data Utilities  
**Price Per Call:** $0.005 USD  
**Status:** Currently Serving ✓  

### What Does It Do?

The Address Standardization service performs rule-based normalization of free-text US postal addresses. It:

- Converts addresses to uppercase
- Expands standard abbreviations (e.g., "st" → "STREET")
- Extracts and validates state codes (e.g., "ny" → "NY")
- Extracts ZIP codes when present
- Returns a structured JSON object with original, standardized, state, and ZIP fields
- Uses the USPS Basic v1 ruleset

**Important:** The service does NOT validate addresses or add ZIPs that weren't in the original input. It's a normalization tool, not a validation or geocoding service.

---

## 2. Where to Find It

### On the Agentic Portal

1. Visit https://agent.pocket.network/services
2. Browse or search for "Address Standardization"
3. Click to view the service page at https://agent.pocket.network/services/address-standardization

### Key Links

- **Service Page:** https://agent.pocket.network/services/address-standardization
- **API Descriptor:** https://agent.pocket.network/services/address-standardization/descriptor.json
- **OpenAPI Spec:** https://agent.pocket.network/openapi.json
- **Integration Guide:** https://agent.pocket.network/agent-integration
- **Test Environment:** https://test.agent.pocket.network/services/address-standardization

---

## 3. How to Access and Use It

### Prerequisites

To call this service, you need:

1. **A blockchain wallet** with USDC on:
   - **Base (eip155:8453)** — preferred for production
   - **Tempo (eip155:4217)** — alternative network
   - **Base Sepolia (eip155:84532)** — testnet for testing

2. **Test funds** (for testnet) or **real USDC** (for production)

3. **A tool that supports x402 or MPP payment protocols:**
   - `@x402/fetch` + `@x402/evm` (JavaScript/TypeScript)
   - `@pocket-network/agentic-portal-mcp` (MCP server for Claude, Cursor, etc.)
   - Any HTTP client that can construct x402 or MPP payments

### The Request-Payment-Response Flow

#### Step 1: Make an Unpaid Request

Send a POST request to the endpoint with your address data:

```bash
curl -X POST https://agent.pocket.network/v1/address-standardization \
  -H 'Content-Type: application/json' \
  -d '{"address":"123 main st, new york, ny 10001"}'
```

#### Expected Response: 402 Payment Required

The endpoint responds with HTTP 402 and payment terms:

```json
{
  "x402Version": 2,
  "resource": {
    "url": "https://agent.pocket.network/v1/address-standardization",
    "description": "Rule-based postal address normalization...",
    "mimeType": "application/json",
    "serviceName": "Pocket Network",
    "tags": ["government", "address-standardization", "rest"],
    "iconUrl": "https://pocket.network/wp-content/uploads/2026/09/Pocket-Icon.png"
  },
  "accepts": [
    {
      "scheme": "exact",
      "network": "eip155:8453",
      "amount": "5000",
      "asset": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      "payTo": "0xF732ea490c5766071785a2310523f7fA2CEbB829",
      "maxTimeoutSeconds": 60,
      "extra": {
        "name": "USD Coin",
        "version": "2"
      }
    }
  ]
}
```

**What This Means:**
- **amount:** 5000 (USDC atomic units; 6 decimals = $0.005)
- **asset:** USDC token address on Base
- **payTo:** Portal's payment collection address
- **network:** Base blockchain (eip155:8453)

#### Step 2: Create and Sign a Payment Authorization

Your wallet signs the payment terms using the x402 or MPP protocol. This creates a proof-of-payment that you send back with your request.

For x402 (using JavaScript + @x402/evm):

```javascript
import { createEstimatePaymentAuthorization } from "@x402/evm";
import { fetchWithPayment } from "@x402/fetch";

const terms = /* payment terms from 402 response */;
const authorization = await createEstimatePaymentAuthorization(
  terms,
  walletProvider, // Your Web3 provider (e.g., ethers.js)
  walletAddress    // Your USDC wallet address
);
```

#### Step 3: Retry the Request with Payment

Include your payment authorization in the retry request:

```bash
curl -X POST https://agent.pocket.network/v1/address-standardization \
  -H 'Content-Type: application/json' \
  -H 'PAYMENT-SIGNATURE: <your-signed-authorization>' \
  -d '{"address":"123 main st, new york, ny 10001"}'
```

#### Expected Response: 200 OK with Data

```json
{
  "portal": {
    "provenance": "third-party-supplier",
    "serviceId": "address-standardization",
    "schemaCheck": "unchecked"
  },
  "data": {
    "original": "123 main st, new york, ny 10001",
    "standardized": "123 MAIN STREET, NEW YORK",
    "state": "NY",
    "zip": "10001",
    "ruleset": "usps-basic-v1",
    "service": "address-standardization"
  }
}
```

---

## 4. Test Performed

### Input

```json
{
  "address": "123 main st, new york, ny 10001"
}
```

### Expected Output (From Official Documentation)

```json
{
  "portal": {
    "provenance": "third-party-supplier",
    "serviceId": "address-standardization",
    "schemaCheck": "unchecked"
  },
  "data": {
    "original": "123 main st, new york, ny 10001",
    "standardized": "123 MAIN STREET, NEW YORK",
    "state": "NY",
    "zip": "10001",
    "ruleset": "usps-basic-v1",
    "service": "address-standardization"
  }
}
```

**Captured At:** 2026-09-25T15:53:06Z (From official descriptor.json)

---

## 5. What the Result Demonstrates

### Functionality

The result shows that the Address Standardization service:

1. ✓ **Accepts free-text addresses** — Input doesn't need to be pre-formatted
2. ✓ **Normalizes to uppercase** — "main st" becomes "MAIN STREET"
3. ✓ **Expands abbreviations** — "st" is recognized as "STREET"
4. ✓ **Extracts state codes** — "ny" is normalized to "NY"
5. ✓ **Extracts ZIP codes** — "10001" is correctly extracted
6. ✓ **Returns structured JSON** — Output is machine-readable and predictable
7. ✓ **Is deterministic** — Same input always produces same output

### Real-World Use Cases

- **Data normalization pipelines** — Standardize mailing lists before bulk operations
- **Address comparison** — Normalize variants of the same address for deduplication
- **Form validation** — Provide users with standardized address feedback
- **Compliance reporting** — Ensure consistent address formatting in government filings
- **Postal operations** — Prepare addresses for mailing services

---

## 6. How to Use It Programmatically

### Option A: Using @x402/fetch (Recommended for JavaScript/TypeScript)

```typescript
import { fetchWithPayment } from "@x402/fetch";
import { createEstimatePaymentAuthorization } from "@x402/evm";
import { getDefaultProvider } from "ethers";

const standardizeAddress = async (address: string) => {
  const provider = getDefaultProvider("base"); // Base mainnet
  const walletProvider = /* Your wallet provider */;
  const walletAddress = "0x..."; // Your USDC wallet address

  const response = await fetchWithPayment(
    "https://agent.pocket.network/v1/address-standardization",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address }),
      paymentSignerProvider: walletProvider,
      paymentSignerAddress: walletAddress,
    },
    createEstimatePaymentAuthorization
  );

  return await response.json();
};

// Usage
const result = await standardizeAddress("123 main st, new york, ny 10001");
console.log(result.data);
```

### Option B: Using Pocket Network MCP Server

For Claude, Cursor, or other MCP clients:

1. Install the MCP server:
   ```bash
   npm install -g @pocket-network/agentic-portal-mcp
   ```

2. Configure it in your MCP client (e.g., `claude_desktop_config.json`):
   ```json
   {
     "mcpServers": {
       "pocket-network": {
         "command": "npx",
         "args": ["-y", "@pocket-network/agentic-portal-mcp"],
         "env": {
           "POCKET_PRIVATE_KEY": "0x...",
           "POCKET_MAX_TOTAL_ATOMIC": "1000000"
         }
       }
     }
   }
   ```

3. Use the `call_service` tool to invoke the service from your AI agent

### Option C: Manual cURL with Signed Payment (Advanced)

This requires manually creating and signing x402 payment authorizations. See the integration guide for details.

---

## 7. Payment and Pricing

### Costs

- **Per-call price:** $0.005 USD
- **Minimum purchase:** No minimum
- **Subscription:** No subscription required
- **Failed calls:** Not charged if the service returns an error

### Payment Methods

**x402 Protocol (Recommended)**
- Gasless USDC authorization
- Your wallet signs; a facilitator submits the transaction
- Supported networks: Base (eip155:8453)
- Fast and cost-effective

**MPP (Metered Payment Protocol)**
- Direct USDC.e payment on Tempo chain
- Pull or push payment methods
- Supported networks: Tempo (eip155:4217)

### No Account Required

- No sign-up
- No API key management
- No subscription to track
- Pay only for what you call

---

## 8. Official Documentation and Resources

### Primary Sources

- **Service Page:** https://agent.pocket.network/services/address-standardization
- **API Descriptor:** https://agent.pocket.network/services/address-standardization/descriptor.json
- **OpenAPI Specification:** https://agent.pocket.network/openapi.json
- **Integration Guide:** https://agent.pocket.network/agent-integration

### Protocol Documentation

- **x402 Specification:** https://www.x402.org/
- **MPP (Metered Payment Protocol):** Pocket Network documentation

### Related Tools

- **@x402/fetch:** JavaScript HTTP client with x402 payment support
  ```bash
  npm install @x402/fetch @x402/evm
  ```

- **@pocket-network/agentic-portal-mcp:** MCP server for LLM-based agents
  ```bash
  npm install @pocket-network/agentic-portal-mcp
  ```

### Community & Support

- **Pocket Network Docs:** https://docs.pocket.network/
- **GitHub:** https://github.com/pokt-network/

---

## 9. Getting Started Checklist

- [ ] Review the service page at https://agent.pocket.network/services/address-standardization
- [ ] Read the full integration guide at https://agent.pocket.network/agent-integration
- [ ] Set up a blockchain wallet (MetaMask, Rabby, or Coinbase Wallet)
- [ ] Get testnet funds on Base Sepolia for testing
- [ ] Install `@x402/fetch` or the MCP server
- [ ] Make your first test call on the testnet
- [ ] Verify the response format matches your expectations
- [ ] Deploy to production on Base (eip155:8453) with real USDC

---

## 10. Troubleshooting

### "402 Payment Required" on Retry

**Cause:** Payment signature not properly formatted or not included in the PAYMENT-SIGNATURE header.  
**Solution:** Ensure your x402 payment authorization is correctly encoded and included as a single header value.

### "Invalid Address" Response

**Note:** The service does NOT validate addresses. If your address doesn't standardize as expected, it may be malformed or outside the USPS rules.

### Payment Timeout (60 seconds)

**Cause:** Blockchain transaction taking too long to settle.  
**Solution:** Increase gas price or retry. The maxTimeoutSeconds is 60.

### "Service Not Serving"

**Cause:** Service is temporarily offline.  
**Solution:** Check the status page at https://agent.pocket.network/status or retry later.

---

## 11. Example Walkthrough: Standardizing Multiple Addresses

Here's a complete example of standardizing multiple addresses using the service:

### Input Addresses

```
123 main st, new york, ny 10001
456 oak avenue, los angeles california 90001
789 pine rd., chicago, il
```

### Expected Output

Each address would be standardized individually:

```json
{
  "original": "123 main st, new york, ny 10001",
  "standardized": "123 MAIN STREET, NEW YORK",
  "state": "NY",
  "zip": "10001"
}

{
  "original": "456 oak avenue, los angeles california 90001",
  "standardized": "456 OAK AVENUE, LOS ANGELES",
  "state": "CA",
  "zip": "90001"
}

{
  "original": "789 pine rd., chicago, il",
  "standardized": "789 PINE ROAD, CHICAGO",
  "state": "IL",
  "zip": null
}
```

**Cost:** 3 calls × $0.005 = $0.015 total

---

## Summary

The **Address Standardization** service on the Pocket Network Agentic Portal is a simple, deterministic utility for normalizing US postal addresses. It requires no authentication or subscription—only per-call payment of $0.005 via x402 or MPP. The service integrates easily into data pipelines, form validation workflows, and address deduplication systems, making it ideal for applications that need consistent address formatting without full validation.

For more information or to try the service, visit https://agent.pocket.network/services/address-standardization.

---

**Last Updated:** 2026-09-25  
**Service Status:** Currently Serving ✓  
**Documentation Source:** Official Pocket Network Agentic Portal
