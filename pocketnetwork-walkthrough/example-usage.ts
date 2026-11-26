/**
 * Example: Calling the Address Standardization Service
 * 
 * This demonstrates how to use the Pocket Network Agentic Portal's
 * Address Standardization service with x402 payment protocol.
 * 
 * Requirements:
 * - npm install @x402/fetch @x402/evm ethers
 * - A wallet with USDC on Base (eip155:8453)
 * - Private key set in environment variable WALLET_PRIVATE_KEY
 */

import { fetchWithPayment } from "@x402/fetch";
import { createEstimatePaymentAuthorization } from "@x402/evm";
import { Wallet, ethers } from "ethers";

/**
 * Standardize a single address using the Pocket Network service
 */
async function standardizeAddress(address: string): Promise<{
  original: string;
  standardized: string;
  state: string;
  zip: string | null;
  ruleset: string;
  service: string;
}> {
  // Initialize wallet (in production, load from secure config)
  const privateKey = process.env.WALLET_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("WALLET_PRIVATE_KEY environment variable not set");
  }

  const wallet = new Wallet(privateKey);
  const provider = new ethers.JsonRpcProvider(
    "https://mainnet.base.org" // Base mainnet RPC
  );
  const walletWithProvider = wallet.connect(provider);

  // Make the request with automatic payment handling
  const response = await fetchWithPayment(
    "https://agent.pocket.network/v1/address-standardization",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ address }),
      // These are required for x402 payment signing
      paymentSignerProvider: walletWithProvider,
      paymentSignerAddress: wallet.address,
    },
    createEstimatePaymentAuthorization
  );

  if (!response.ok) {
    throw new Error(
      `API error: ${response.status} ${response.statusText}`
    );
  }

  const json = await response.json();
  return json.data;
}

/**
 * Standardize multiple addresses (batch processing)
 */
async function standardizeAddresses(
  addresses: string[]
): Promise<Record<string, any>[]> {
  const results = [];

  for (const address of addresses) {
    console.log(`\nProcessing: ${address}`);
    try {
      const result = await standardizeAddress(address);
      console.log(`Result:`, result);
      results.push({
        input: address,
        output: result,
        success: true,
      });
    } catch (error) {
      console.error(`Error processing address: ${error}`);
      results.push({
        input: address,
        error: String(error),
        success: false,
      });
    }

    // Add a small delay between requests to avoid rate limiting
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  return results;
}

/**
 * Example: MCP Server Approach (for Claude, Cursor, etc.)
 * 
 * Instead of direct API calls, use the MCP server:
 * 
 * 1. Install: npm install @pocket-network/agentic-portal-mcp
 * 
 * 2. Configure in .cursor/mcp.json or claude_desktop_config.json:
 * {
 *   "mcpServers": {
 *     "pocket-network": {
 *       "command": "npx",
 *       "args": ["-y", "@pocket-network/agentic-portal-mcp"],
 *       "env": {
 *         "POCKET_PRIVATE_KEY": "0x...",
 *         "POCKET_MAX_TOTAL_ATOMIC": "1000000"
 *       }
 *     }
 *   }
 * }
 * 
 * 3. Use in your AI agent with the call_service tool:
 * - Tool: call_service
 * - Params:
 *   - serviceId: "address-standardization"
 *   - path: "/v1/address"
 *   - method: "POST"
 *   - body: { "address": "123 main st, new york, ny 10001" }
 */

/**
 * Run demonstration
 */
async function main() {
  console.log("=== Pocket Network Address Standardization Service ===\n");

  // Example addresses to standardize
  const testAddresses = [
    "123 main st, new york, ny 10001",
    "456 oak avenue, los angeles california 90001",
    "789 pine rd., chicago, il",
    "1600 pennsylvania ave nw, washington dc 20500",
  ];

  console.log("Processing addresses...");
  const results = await standardizeAddresses(testAddresses);

  console.log("\n=== Summary ===");
  console.log(`Total requests: ${results.length}`);
  console.log(
    `Successful: ${results.filter((r) => r.success).length}`
  );
  console.log(
    `Failed: ${results.filter((r) => !r.success).length}`
  );
  console.log(`Total cost: $${results.length * 0.005}`);

  // Output results as JSON
  console.log("\n=== Results ===");
  console.log(JSON.stringify(results, null, 2));
}

// Run if executed directly
if (require.main === module) {
  main().catch(console.error);
}

export { standardizeAddress, standardizeAddresses };
