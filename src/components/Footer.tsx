import React from 'react';
import { useApp } from '../context/AppContext';
import { ExternalLink, Radio, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveTab } = useApp();

  return (
    <footer className="w-full bg-[#3f330f] text-[#f7e7bb] border-t border-[#574a24] pt-16 pb-12 transition-colors">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#574a24]">
          
          {/* Col 1: Brand & Overview (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {/* Contained box/frame with lighter background so it stands out on the dark brown footer */}
              <div className="w-10 h-10 rounded-xl bg-[#fff8ef] border border-[#f3e2ae] p-1 shadow-md flex items-center justify-center">
                <img 
                  src="https://lh3.googleusercontent.com/aida/AP1WRLvFQylmz7hK-l1JqaiXC4FUKT_IYkHpOQ29NNLE-cKEZNKgRtbEZPc1iPNsNiY2XOECP_bAblJaVynNtZUIL4yaGCq89juJf0wi8iCGnnq_6IWLW3vT3A6BU-52NIzwVham9Y8ceWRzCJ5LpnmLDa5ldmXx4FJqWkdrTHU4T3aOWNMjk26Fka1Nl-YSrxsA9VLjZUzy161tf7nNdI7tX99QNPuPyWRfW0V-RIKf_QXmak7YuKwFKANbGJcl" 
                  alt="Wildfox Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-['Manrope'] font-bold text-2xl text-[#ffffff] tracking-tight">
                Wildfox
              </span>
            </div>

            <p className="font-['Be_Vietnam_Pro'] text-sm text-[#d8c594] leading-relaxed max-w-md">
              Decentralized video and audio streaming on Aptos powered by Shelby Protocol's high-throughput storage network. Empowering creators with real-time media delivery, cryptographic verification, and direct wallet micro-tips.
            </p>

            <div className="flex items-center gap-2 text-xs font-['JetBrains_Mono'] text-[#f5e1ae]/80 pt-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Shelbynet Storage v1.2</span>
              <span className="text-[#8e7f53]">•</span>
              <span>Aptos Testnet</span>
            </div>
          </div>

          {/* Col 2: Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-['Manrope'] font-bold text-sm text-[#ffffff] uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 font-['Be_Vietnam_Pro'] text-sm text-[#d8c594]">
              <li>
                <button 
                  onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-[#ffffff] transition-colors"
                >
                  Homepage
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActiveTab('watch'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-[#ffffff] transition-colors"
                >
                  Discovery Deck
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActiveTab('uploads'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-[#ffffff] transition-colors"
                >
                  Creator Studio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActiveTab('docs'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-[#ffffff] transition-colors"
                >
                  Protocol Docs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Protocol Ecosystem (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-['Manrope'] font-bold text-sm text-[#ffffff] uppercase tracking-wider">
              Network
            </h4>
            <ul className="space-y-2 font-['Be_Vietnam_Pro'] text-sm text-[#d8c594]">
              <li>
                <a 
                  href="https://explorer.aptoslabs.com/?network=testnet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ffffff] transition-colors flex items-center gap-1.5"
                >
                  <span>Aptos Explorer</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a 
                  href="https://shelby.storage" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-[#ffffff] transition-colors flex items-center gap-1.5"
                >
                  <span>Shelby Protocol</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <span className="text-[#8e7f53] cursor-default">Clay Erasure Coding</span>
              </li>
              <li>
                <span className="text-[#8e7f53] cursor-default">Testnet RPC Nodes</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Creator Credits & GitHub (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-['Manrope'] font-bold text-sm text-[#ffffff] uppercase tracking-wider">
              Community & Build
            </h4>
            
            <div className="bg-[#574a24]/60 border border-[#70643a] p-4 rounded-xl space-y-3">
              <div className="text-xs text-[#f3e2ae] font-['Be_Vietnam_Pro']">
                Created for the decentralized streaming ecosystem.
              </div>

              {/* Required visible GitHub icon linking to https://github.com/xavierzca next to "Built by Xavier Zca" */}
              <a
                href="https://github.com/xavierzca"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#fff8ef] text-[#3f330f] hover:bg-[#ffffff] px-4 py-2 rounded-lg font-['Manrope'] font-bold text-xs shadow transition-all hover:scale-[1.02] group"
                id="github-creator-link"
              >
                {/* Visible GitHub Icon SVG */}
                <svg
                  className="w-4 h-4 text-[#3f330f] fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>Built by Xavier Zca</span>
                <ExternalLink className="w-3 h-3 text-[#574a24] opacity-60 group-hover:opacity-100" />
              </a>
            </div>
          </div>

        </div>

        {/* Varied Footer Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-['Be_Vietnam_Pro'] text-[#d8c594]">
          <p className="text-center md:text-left max-w-2xl leading-relaxed">
            Wildfox operates as an autonomous, open-source streaming interface on the Shelby storage network. All media chunksets, Merkle commitments, and micro-tips are executed trustlessly via Aptos smart contracts without centralized custody.
          </p>
          <div className="font-['JetBrains_Mono'] text-[#8e7f53] text-center md:text-right shrink-0">
            © 2024 Wildfox. Real-time sovereign media.
          </div>
        </div>

      </div>
    </footer>
  );
};
