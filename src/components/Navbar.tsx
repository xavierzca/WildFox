import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useWalletAccount } from '../context/WalletContext';
import { formatAddress, getAptosExplorerTxUrl } from '../services/aptosService';
import { Wallet, LogOut, ExternalLink, CheckCircle2, ChevronDown, User, Play, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, setUploadModalOpen } = useApp();
  const { connected, address, balanceApt, connect, disconnect } = useWalletAccount();
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    try {
      setIsConnecting(true);
      await connect('Petra');
    } catch (err: any) {
      console.warn('Petra connect prompt error:', err);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#fff8ef]/90 backdrop-blur-xl border-b border-[#cec6b7]/30 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
      <div className="h-20 max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Brand Logo & Wordmark */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-logo-container"
        >
          {/* Framed box with lighter background so logo has high contrast */}
          <div className="w-11 h-11 rounded-xl bg-[#fff3d4] border border-[#cec6b7]/60 p-1 shadow-sm flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:border-[#574a24]">
            <img 
              src="https://lh3.googleusercontent.com/aida/AP1WRLvFQylmz7hK-l1JqaiXC4FUKT_IYkHpOQ29NNLE-cKEZNKgRtbEZPc1iPNsNiY2XOECP_bAblJaVynNtZUIL4yaGCq89juJf0wi8iCGnnq_6IWLW3vT3A6BU-52NIzwVham9Y8ceWRzCJ5LpnmLDa5ldmXx4FJqWkdrTHU4T3aOWNMjk26Fka1Nl-YSrxsA9VLjZUzy161tf7nNdI7tX99QNPuPyWRfW0V-RIKf_QXmak7YuKwFKANbGJcl"
              alt="Wildfox Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-['Manrope'] font-extrabold text-2xl tracking-tight text-[#3f330f] group-hover:text-[#574a24] transition-colors">
            Wildfox
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-2 lg:gap-3" id="main-navigation">
          <button
            onClick={() => setActiveTab('home')}
            className={`font-['Manrope'] font-bold text-sm lg:text-base px-5 py-2 rounded-full transition-all duration-200 ${
              activeTab === 'home'
                ? 'bg-[#f3e2ae] text-[#70643a] shadow-sm font-extrabold'
                : 'text-[#4b463b] hover:text-[#221b01] hover:bg-[#fff3d4]'
            }`}
          >
            Home
          </button>
          
          <button
            onClick={() => setActiveTab('watch')}
            className={`font-['Manrope'] font-bold text-sm lg:text-base px-5 py-2 rounded-full transition-all duration-200 ${
              activeTab === 'watch'
                ? 'bg-[#f3e2ae] text-[#70643a] shadow-sm font-extrabold'
                : 'text-[#4b463b] hover:text-[#221b01] hover:bg-[#fff3d4]'
            }`}
          >
            Watch
          </button>

          <button
            onClick={() => {
              if (!connected) {
                handleConnect();
              }
              setActiveTab('uploads');
            }}
            className={`font-['Manrope'] font-bold text-sm lg:text-base px-5 py-2 rounded-full transition-all duration-200 ${
              activeTab === 'uploads'
                ? 'bg-[#f3e2ae] text-[#70643a] shadow-sm font-extrabold'
                : 'text-[#4b463b] hover:text-[#221b01] hover:bg-[#fff3d4]'
            }`}
          >
            Upload
          </button>

          <button
            onClick={() => setActiveTab('docs')}
            className={`font-['Manrope'] font-bold text-sm lg:text-base px-5 py-2 rounded-full transition-all duration-200 ${
              activeTab === 'docs'
                ? 'bg-[#f3e2ae] text-[#70643a] shadow-sm font-extrabold'
                : 'text-[#4b463b] hover:text-[#221b01] hover:bg-[#fff3d4]'
            }`}
          >
            Docs
          </button>
        </nav>

        {/* Right Section: Wallet & User Profile */}
        <div className="flex items-center gap-3 md:gap-4">
          {connected && address ? (
            <div className="relative">
              <button
                onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                className="flex items-center gap-2.5 bg-[#fdedc0] hover:bg-[#f7e7bb] text-[#3f330f] border border-[#cec6b7]/50 px-4 py-2 rounded-full shadow-sm transition-all text-sm font-['JetBrains_Mono']"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                <span className="font-semibold text-xs">{balanceApt.toFixed(2)} APT</span>
                <span className="text-xs text-[#70643a] opacity-80 border-l border-[#cec6b7] pl-2">
                  {formatAddress(address)}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#3f330f]" />
              </button>

              {accountDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-64 bg-[#ffffff] border border-[#cec6b7] rounded-2xl shadow-xl p-4 z-50 font-['Be_Vietnam_Pro'] text-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#cec6b7]/30">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#f3e2ae] flex items-center justify-center text-[#3f330f]">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-xs text-[#221b01]">Aptos Testnet</div>
                        <div className="font-mono text-[11px] text-[#4b463b]">{formatAddress(address)}</div>
                      </div>
                    </div>
                  </div>

                  <div className="py-3 flex flex-col gap-2 border-b border-[#cec6b7]/30">
                    <div className="flex justify-between text-xs text-[#4b463b]">
                      <span>Available Balance</span>
                      <span className="font-bold font-mono text-[#221b01]">{balanceApt.toFixed(4)} APT</span>
                    </div>
                    <div className="flex justify-between text-xs text-[#4b463b]">
                      <span>Protocol Network</span>
                      <span className="font-semibold text-[#6b5d35]">Shelbynet (Testnet)</span>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-col gap-1.5">
                    <a
                      href={getAptosExplorerTxUrl(address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[#4b463b] hover:bg-[#fff8ef] hover:text-[#221b01] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#6b5d35]" />
                      <span>View on Aptos Explorer</span>
                    </a>

                    <button
                      onClick={() => {
                        disconnect();
                        setAccountDropdownOpen(false);
                      }}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-rose-700 hover:bg-rose-50 transition-colors w-full text-left"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Disconnect Wallet</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={handleConnect}
              disabled={isConnecting}
              className="bg-[#3f330f] text-[#ffffff] font-['Manrope'] font-bold text-sm md:text-base px-6 py-2.5 rounded-full hover:bg-[#574a24] active:scale-95 transition-all shadow-sm flex items-center gap-2"
            >
              <Wallet className="w-4 h-4 text-[#f3e2ae]" />
              <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
            </button>
          )}

          {/* User Icon Circle */}
          <button 
            onClick={() => setActiveTab('uploads')}
            className="w-10 h-10 rounded-full bg-[#3f330f] hover:bg-[#574a24] flex items-center justify-center text-[#ffffff] transition-transform hover:scale-105 shadow-sm"
            title="Creator Dashboard"
          >
            <User className="w-5 h-5 text-[#f5e1ae]" />
          </button>
        </div>

      </div>
    </header>
  );
};
