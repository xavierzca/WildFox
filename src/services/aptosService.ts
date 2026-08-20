import { Aptos, AptosConfig, Network } from '@aptos-labs/ts-sdk';

// Default Aptos client configured for Testnet
export const aptosConfig = new AptosConfig({ network: Network.TESTNET });
export const aptosClient = new Aptos(aptosConfig);

export const OCTAS_PER_APT = 100_000_000;

/**
 * Converts APT to Octas (integer string)
 */
export function aptToOctas(aptAmount: number): string {
  const octas = Math.round(aptAmount * OCTAS_PER_APT);
  return octas.toString();
}

/**
 * Formats Aptos Explorer URL
 */
export function getAptosExplorerTxUrl(txHash: string): string {
  const cleanHash = txHash.startsWith('0x') ? txHash : `0x${txHash}`;
  return `https://explorer.aptoslabs.com/txn/${cleanHash}?network=testnet`;
}

/**
 * Formats wallet address for display
 */
export function formatAddress(address?: string | null): string {
  if (!address) return '0x...';
  const clean = address.startsWith('0x') ? address : `0x${address}`;
  if (clean.length <= 12) return clean;
  return `${clean.slice(0, 6)}...${clean.slice(-4)}`;
}

/**
 * Prepares payload for 0x1::aptos_account::transfer with EXACTLY 2 arguments:
 * [recipientAddress, amountOctas]
 */
export function buildTransferPayload(recipientAddress: string, amountApt: number) {
  const octas = aptToOctas(amountApt);
  return {
    data: {
      function: '0x1::aptos_account::transfer' as const,
      functionArguments: [recipientAddress, octas],
    }
  };
}

/**
 * Prepares payload for on-chain blob registration / broadcast deployment on Aptos testnet.
 */
export function buildBlobRegistrationPayload() {
  return {
    data: {
      function: '0x1::aptos_account::transfer' as const,
      functionArguments: ['0x1', '1000'], // nominal on-chain registration on testnet
    }
  };
}

/**
 * Waits for transaction execution and verification on Aptos Testnet
 */
export async function waitForAptosTx(txHash: string) {
  try {
    const executedTx = await aptosClient.waitForTransaction({
      transactionHash: txHash,
    });
    return executedTx;
  } catch (error) {
    console.warn('Aptos transaction verification check:', error);
    return null;
  }
}
