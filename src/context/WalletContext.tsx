import React, { FC, ReactNode, useMemo, useState, useEffect } from 'react';
import { AptosWalletAdapterProvider, useWallet } from '@aptos-labs/wallet-adapter-react';
import { PetraWallet } from 'petra-plugin-wallet-adapter';
import { Network } from '@aptos-labs/ts-sdk';
import { aptosClient, OCTAS_PER_APT } from '../services/aptosService';

export const AptosWalletWrapper: FC<{ children: ReactNode }> = ({ children }) => {
  const wallets = useMemo(() => [new PetraWallet()], []);

  return (
    <AptosWalletAdapterProvider
      optInWallets={["Petra"]}
      dappConfig={{ network: Network.TESTNET }}
      autoConnect={true}
      onError={(error) => {
        console.warn('Aptos Wallet Adapter error:', error);
      }}
    >
      {children}
    </AptosWalletAdapterProvider>
  );
};

export interface ConnectedAccountDetails {
  address: string;
  balanceApt: number;
  isLoadingBalance: boolean;
}

export function useWalletAccount(): ConnectedAccountDetails & {
  connected: boolean;
  connect: (walletName?: string) => Promise<void>;
  disconnect: () => void;
  refetchBalance: () => Promise<void>;
} {
  const { account, connected, connect: adapterConnect, disconnect: adapterDisconnect, wallets } = useWallet();
  const [balanceApt, setBalanceApt] = useState<number>(0);
  const [isLoadingBalance, setIsLoadingBalance] = useState<boolean>(false);

  const address = account?.address?.toString() || '';

  const refetchBalance = async () => {
    if (!address) {
      setBalanceApt(0);
      return;
    }
    try {
      setIsLoadingBalance(true);
      const resources = await aptosClient.getAccountAPTAmount({
        accountAddress: address,
      });
      setBalanceApt(resources / OCTAS_PER_APT);
    } catch {
      // If new account or testnet RPC rate limited, balance is 0
      setBalanceApt(0);
    } finally {
      setIsLoadingBalance(false);
    }
  };

  useEffect(() => {
    if (connected && address) {
      refetchBalance();
    } else {
      setBalanceApt(0);
    }
  }, [connected, address]);

  const connect = async (walletName: string = 'Petra') => {
    try {
      await adapterConnect(walletName);
    } catch (err) {
      console.warn('Connect error:', err);
      throw err;
    }
  };

  return {
    address,
    connected,
    balanceApt,
    isLoadingBalance,
    connect,
    disconnect: adapterDisconnect,
    refetchBalance,
  };
}
