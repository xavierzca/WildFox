import React from 'react';
import { HardDrive, ShieldCheck, Cpu, Code2, ExternalLink, Sparkles, Layers, Radio } from 'lucide-react';

export const DocsView: React.FC = () => {
  return (
    <div className="w-full max-w-[1100px] mx-auto px-6 md:px-12 py-10 space-y-12 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="space-y-3 border-b border-[#cec6b7]/40 pb-6">
        <div className="flex items-center gap-2 text-xs font-['Manrope'] font-bold text-[#574a24] uppercase tracking-wider">
          <Code2 className="w-4 h-4 text-amber-600" />
          <span>Shelby Architecture & Specifications</span>
        </div>
        <h1 className="font-['Manrope'] font-black text-3xl sm:text-4xl text-[#221b01]">
          Decentralized Media Delivery Protocol
        </h1>
        <p className="font-['Be_Vietnam_Pro'] text-sm sm:text-base text-[#4b463b] leading-relaxed">
          How Wildfox pairs high-throughput distributed storage on Shelby Protocol with on-chain coordination on the Aptos blockchain.
        </p>
      </div>

      {/* 3 Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-[#ffffff] border border-[#cec6b7] space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-[#fdedc0] text-[#574a24] flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="font-['Manrope'] font-bold text-base text-[#221b01]">
            Clay Erasure Coding
          </h3>
          <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] leading-relaxed">
            Data is split into systematic data chunks and Cauchy parity shards (16,10 scheme), ensuring data is reconstructable even if storage providers fail.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-[#ffffff] border border-[#cec6b7] space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-[#fdedc0] text-[#574a24] flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="font-['Manrope'] font-bold text-base text-[#221b01]">
            Aptos On-Chain Registry
          </h3>
          <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] leading-relaxed">
            Every transmission commit stores a cryptographic Merkle root hash on Aptos Testnet, providing immutable timestamping and ownership proof.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-[#ffffff] border border-[#cec6b7] space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-[#fdedc0] text-[#574a24] flex items-center justify-center">
            <Radio className="w-5 h-5" />
          </div>
          <h3 className="font-['Manrope'] font-bold text-base text-[#221b01]">
            Sub-Second Streaming
          </h3>
          <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] leading-relaxed">
            Direct peer chunk pipeline allows real-time audio and 1080p lossless video playback with immediate time-to-first-frame across all browsers.
          </p>
        </div>
      </div>

      {/* Code Snippet Example */}
      <div className="space-y-4">
        <h2 className="font-['Manrope'] font-extrabold text-2xl text-[#221b01]">
          Aptos Micro-Tipping Contract Interface
        </h2>
        <p className="font-['Be_Vietnam_Pro'] text-sm text-[#4b463b]">
          Wildfox calls the standard Aptos transfer entry function with 2 exact parameters (recipient address and octas value):
        </p>

        <div className="p-5 rounded-2xl bg-[#221b01] text-[#f7e7bb] font-['JetBrains_Mono'] text-xs overflow-x-auto shadow-inner space-y-2">
          <div className="text-[#8e7f53]">// 1 APT = 100,000,000 Octas</div>
          <div>
            <span className="text-[#f3e2ae]">const</span> <span className="text-white">payload</span> = &#123;
          </div>
          <div className="pl-4">
            <span className="text-[#d8c594]">data:</span> &#123;
          </div>
          <div className="pl-8">
            <span className="text-[#d8c594]">function:</span> <span className="text-emerald-400">"0x1::aptos_account::transfer"</span>,
          </div>
          <div className="pl-8">
            <span className="text-[#d8c594]">functionArguments:</span> [
          </div>
          <div className="pl-12 text-amber-300">
            creatorAddress, <span className="text-[#8e7f53]">// Recipient hex address</span>
          </div>
          <div className="pl-12 text-amber-300">
            octasAmount     <span className="text-[#8e7f53]">// Integer string in octas</span>
          </div>
          <div className="pl-8">]</div>
          <div className="pl-4">&#125;</div>
          <div>&#125;;</div>
        </div>
      </div>

      {/* External Resources */}
      <div className="p-6 rounded-3xl bg-[#fff3d4] border border-[#d8c594] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-['Manrope'] font-bold text-base text-[#221b01]">
            Explore Shelby Protocol
          </h4>
          <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b]">
            Review SDK documentation, network RPC endpoints, and storage node provider specs.
          </p>
        </div>

        <a
          href="https://explorer.aptoslabs.com/?network=testnet"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full bg-[#3f330f] hover:bg-[#574a24] text-[#ffffff] font-['Manrope'] font-bold text-xs shadow transition-all flex items-center gap-2 shrink-0"
        >
          <span>Aptos Explorer Testnet</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

    </div>
  );
};
