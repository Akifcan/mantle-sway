'use client';
import { MANTLE_TESTNET_CHAIN_ID, SEPOILA_CHAIN_ID } from '@/config/constants';
import useUserStore from '@/store/user';
import Image from 'next/image';

export default function ChainInfo() {
  const { chain } = useUserStore();

  if (!chain) {
    return null;
  }

  const getChainLabel = () => {
    switch (chain) {
      case MANTLE_TESTNET_CHAIN_ID:
        return 'Welcome to Mantle Network';
      case SEPOILA_CHAIN_ID:
        return 'Welcome to Sepolia Chain';
    }
  };

  const getChainStyles = () => {
    switch (chain) {
      case MANTLE_TESTNET_CHAIN_ID:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case SEPOILA_CHAIN_ID:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className={`sticky top-0 right-4 px-4 py-2 rounded-lg border text-lg font-medium backdrop-blur-sm z-50 flex flex-wrap gap-5 items-center ${getChainStyles()}`}>
      {getChainLabel()}
    </div>
  );
}