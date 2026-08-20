import React from 'react';
import { useApp } from '../context/AppContext';
import { formatAddress } from '../services/aptosService';
import { 
  Play, Radio, Heart, ArrowRight, ShieldCheck, HardDrive, 
  Sparkles, Layers, Activity, Eye, ExternalLink, Info, Users, Clock, Compass, Upload 
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const { transmissions, tips, setActiveTab, openPlayer, openTipModal, setUploadModalOpen } = useApp();

  const heroTransmission = transmissions.length > 0 ? transmissions[0] : null;
  const featuredTransmissions = transmissions.slice(1, 4);

  const totalViews = transmissions.reduce((acc, t) => acc + (t.views || 0), 0);
  const latestTip = tips.length > 0 ? tips[0] : null;

  return (
    <div className="w-full space-y-24 pb-20 pt-8 animate-in fade-in duration-300">
      
      {/* 1. Hero Section */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Headline & Action Buttons (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fdedc0] border border-[#d8c594] text-[#3f330f] font-['JetBrains_Mono'] text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Live on Shelby Protocol</span>
          </div>

          {/* Main Headline (Punctuation-free) */}
          <h1 className="font-['Manrope'] font-black text-4xl sm:text-5xl lg:text-6xl text-[#221b01] leading-[1.08] tracking-tight">
            Streaming Media Actually Decentralized
          </h1>

          {/* Subtext */}
          <p className="font-['Be_Vietnam_Pro'] text-base sm:text-lg text-[#4b463b] leading-relaxed max-w-2xl">
            Owned by creators, stored on Shelby Protocol. Experience real-time streaming with on-chain view tracking and direct wallet-to-wallet tipping. No middlemen.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {heroTransmission ? (
              <button
                onClick={() => openPlayer(heroTransmission)}
                className="bg-[#3f330f] text-[#ffffff] hover:bg-[#574a24] active:scale-95 px-8 py-4 rounded-full font-['Manrope'] font-bold text-base shadow-lg hover:shadow-xl transition-all flex items-center gap-3 group"
              >
                <div className="w-7 h-7 rounded-full bg-[#f3e2ae] text-[#3f330f] flex items-center justify-center transition-transform group-hover:scale-110">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                <span>Start Watching</span>
              </button>
            ) : (
              <button
                onClick={() => setUploadModalOpen(true)}
                className="bg-[#3f330f] text-[#ffffff] hover:bg-[#574a24] active:scale-95 px-8 py-4 rounded-full font-['Manrope'] font-bold text-base shadow-lg hover:shadow-xl transition-all flex items-center gap-3 group"
              >
                <div className="w-7 h-7 rounded-full bg-[#f3e2ae] text-[#3f330f] flex items-center justify-center transition-transform group-hover:scale-110">
                  <Upload className="w-3.5 h-3.5 text-[#3f330f]" />
                </div>
                <span>Initialize Broadcast</span>
              </button>
            )}

            <button
              onClick={() => {
                setActiveTab('watch');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#fff3d4] hover:bg-[#fdedc0] text-[#3f330f] border border-[#cec6b7] px-8 py-4 rounded-full font-['Manrope'] font-bold text-base transition-all flex items-center gap-2 hover:border-[#574a24]"
            >
              <Compass className="w-4 h-4 text-[#574a24]" />
              <span>Explore Directory</span>
            </button>
          </div>

          {/* Dynamic Metrics */}
          <div className="pt-6 border-t border-[#cec6b7]/40 flex items-center gap-10">
            <div>
              <div className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#221b01]">
                {transmissions.length}
              </div>
              <div className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] font-medium mt-0.5">
                Active Transmissions
              </div>
            </div>

            <div className="w-px h-10 bg-[#cec6b7]/50"></div>

            <div>
              <div className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#221b01]">
                {totalViews.toLocaleString()}
              </div>
              <div className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] font-medium mt-0.5">
                Total Views
              </div>
            </div>

            <div className="w-px h-10 bg-[#cec6b7]/50"></div>

            <div>
              <div className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#574a24]">
                100%
              </div>
              <div className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] font-medium mt-0.5">
                On-Chain Proven
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Hero Live Card (5 cols) */}
        <div className="lg:col-span-5 relative">
          
          {heroTransmission ? (
            <div 
              onClick={() => openPlayer(heroTransmission)}
              className="group relative bg-[#ffffff] rounded-3xl p-3 border border-[#cec6b7]/70 shadow-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-[#574a24]"
            >
              {/* Visual Thumbnail */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
                <img 
                  src={heroTransmission.thumbnailUrl}
                  alt={heroTransmission.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* LIVE tag */}
                <div className="absolute top-4 left-4 bg-rose-600 text-white font-['Manrope'] font-extrabold text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                  <span>STREAMING</span>
                </div>

                {/* Viewers badge */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white font-['JetBrains_Mono'] text-xs px-3 py-1 rounded-full flex items-center gap-1.5">
                  <Users className="w-3 h-3 text-rose-400" />
                  <span>{heroTransmission.views.toLocaleString()} views</span>
                </div>

                {/* Play Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#f3e2ae] text-[#3f330f] flex items-center justify-center shadow-xl group-hover:scale-110 active:scale-95 transition-all">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </div>
                </div>
              </div>

              {/* Card Content & Details */}
              <div className="p-4 space-y-3 bg-[#ffffff]">
                <div className="flex items-center justify-between">
                  <span className="bg-[#fdedc0] text-[#3f330f] font-['Manrope'] font-bold text-xs px-3 py-0.5 rounded-full">
                    {heroTransmission.category}
                  </span>
                  <span className="font-['JetBrains_Mono'] text-xs text-[#574a24] font-semibold">
                    Shelby Stream • Clay (16,10)
                  </span>
                </div>

                <h3 className="font-['Manrope'] font-bold text-lg text-[#221b01] group-hover:text-[#574a24] transition-colors">
                  {heroTransmission.title}
                </h3>

                <div className="flex items-center justify-between pt-2 border-t border-[#cec6b7]/30 text-xs font-['Be_Vietnam_Pro'] text-[#4b463b]">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#fdedc0] overflow-hidden">
                      <img 
                        src={heroTransmission.creatorAvatar} 
                        alt="Creator"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="font-['JetBrains_Mono'] font-bold text-[#221b01]">
                      {formatAddress(heroTransmission.creatorAddress)}
                    </span>
                  </div>

                  <span className="font-['JetBrains_Mono'] text-[#574a24] font-semibold">
                    {heroTransmission.duration}
                  </span>
                </div>
              </div>

              {/* Floating Tipped Recently Badge (Only if real tip exists) */}
              {latestTip && (
                <div className="absolute -bottom-2 -left-2 sm:bottom-4 sm:-left-6 bg-[#fff8ef] border border-[#d8c594] rounded-2xl p-3 shadow-xl flex items-center gap-3 backdrop-blur-sm">
                  <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                    <Heart className="w-4 h-4 fill-current" />
                  </div>
                  <div className="text-xs">
                    <div className="font-['Manrope'] font-bold text-[#221b01]">Tipped recently</div>
                    <div className="font-['JetBrains_Mono'] font-bold text-[#574a24]">{latestTip.amountApt} APT on Aptos</div>
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div 
              onClick={() => setUploadModalOpen(true)}
              className="bg-[#ffffff] rounded-3xl p-8 border border-[#cec6b7]/80 shadow-xl space-y-6 text-center cursor-pointer hover:border-[#574a24] transition-all"
            >
              <div className="w-16 h-16 rounded-3xl bg-[#fdedc0] text-[#574a24] mx-auto flex items-center justify-center shadow-inner">
                <Radio className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-['Manrope'] font-extrabold text-2xl text-[#221b01]">
                  Decentralized Stream Ready
                </h3>
                <p className="font-['Be_Vietnam_Pro'] text-sm text-[#4b463b] leading-relaxed">
                  No active broadcasts found on the network. Connect your Petra wallet to upload and stream the first media blob on Shelby Protocol.
                </p>
              </div>
              <button
                className="bg-[#3f330f] hover:bg-[#574a24] text-[#ffffff] font-['Manrope'] font-bold text-sm px-6 py-3 rounded-full shadow transition-all inline-flex items-center gap-2"
              >
                <Upload className="w-4 h-4 text-[#f3e2ae]" />
                <span>Upload First Transmission</span>
              </button>
            </div>
          )}

        </div>

      </section>

      {/* 2. Featured Curations Shelf */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#cec6b7]/40 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-['Manrope'] font-bold uppercase tracking-wider text-[#574a24]">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Verified Network Transmissions</span>
            </div>
            <h2 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#221b01]">
              Featured Curations
            </h2>
            <p className="font-['Be_Vietnam_Pro'] text-sm text-[#4b463b]">
              Media broadcasts from the decentralized network with cryptographic integrity proofs.
            </p>
          </div>

          <button
            onClick={() => {
              setActiveTab('watch');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm font-['Manrope'] font-bold text-[#3f330f] hover:text-[#574a24] transition-colors"
          >
            <span>View All Transmissions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Column Card Grid or Clean Empty State */}
        {featuredTransmissions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTransmissions.map((item) => (
              <div
                key={item.id}
                onClick={() => openPlayer(item)}
                className="group bg-[#ffffff] rounded-3xl p-3.5 border border-[#cec6b7]/60 hover:border-[#574a24] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
                    <img 
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute top-3 left-3 bg-[#fdedc0]/90 backdrop-blur-sm text-[#3f330f] font-['Manrope'] font-bold text-xs px-2.5 py-0.5 rounded-full">
                      {item.category}
                    </div>

                    <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white font-['JetBrains_Mono'] text-xs px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{item.duration}</span>
                    </div>

                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-200">
                      <div className="w-12 h-12 rounded-full bg-[#f3e2ae] text-[#3f330f] flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="font-['Manrope'] font-bold text-base text-[#221b01] group-hover:text-[#574a24] transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Footer row */}
                <div className="pt-4 mt-3 border-t border-[#cec6b7]/30 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-[#4b463b] font-['JetBrains_Mono']">
                    <span className="font-bold text-[#221b01]">{formatAddress(item.creatorAddress)}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[#4b463b] font-['JetBrains_Mono']">
                      <Eye className="w-3 h-3 text-[#574a24]" />
                      <span>{item.views.toLocaleString()}</span>
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openTipModal(item);
                      }}
                      className="p-1.5 rounded-full bg-[#fff8ef] hover:bg-rose-50 text-rose-600 border border-[#cec6b7]/50 hover:border-rose-300 transition-colors"
                      title="Tip Creator"
                    >
                      <Heart className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-3xl bg-[#fff8ef] border border-[#cec6b7]/50 text-center space-y-3">
            <Radio className="w-8 h-8 text-[#574a24] mx-auto opacity-50" />
            <h3 className="font-['Manrope'] font-bold text-base text-[#221b01]">
              No Curated Transmissions Yet
            </h3>
            <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b]">
              Uploaded media blobs will automatically register and appear in network curations.
            </p>
          </div>
        )}

      </section>

      {/* 3. Built for Longevity / Protocol Metrics */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="bg-[#fff3d4] border border-[#d8c594] rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-['Manrope'] font-bold text-[#574a24] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Decentralized Architecture</span>
            </div>

            <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#221b01]">
              Built for Longevity
            </h2>

            <p className="font-['Be_Vietnam_Pro'] text-base text-[#4b463b] leading-relaxed max-w-xl">
              Wildfox leverages decentralized storage to ensure your content remains accessible, censorship-resistant, and entirely under your cryptographic control.
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-['Be_Vietnam_Pro'] text-[#221b01]">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#fdedc0] text-[#574a24] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</span>
                <div>
                  <strong className="font-['Manrope'] block">Cryptographic Ownership</strong>
                  <span className="text-xs text-[#4b463b]">All transmissions committed to Aptos Testnet</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#fdedc0] text-[#574a24] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</span>
                <div>
                  <strong className="font-['Manrope'] block">Distributed Delivery</strong>
                  <span className="text-xs text-[#4b463b]">Zero buffering with sub-second time-to-first-frame</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 bg-[#ffffff] p-6 rounded-2xl border border-[#cec6b7]/50 shadow-sm">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-['JetBrains_Mono']">
                <span className="text-[#4b463b]">Active Storage Scheme</span>
                <span className="font-bold text-[#221b01]">Clay (16,10)</span>
              </div>
              <div className="w-full bg-[#fff8ef] h-2.5 rounded-full overflow-hidden border border-[#cec6b7]/40">
                <div className="bg-[#574a24] h-full w-[100%] rounded-full"></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-['JetBrains_Mono']">
                <span className="text-[#4b463b]">Target Network</span>
                <span className="font-bold text-[#221b01]">Shelbynet / Aptos Testnet</span>
              </div>
              <div className="w-full bg-[#fff8ef] h-2.5 rounded-full overflow-hidden border border-[#cec6b7]/40">
                <div className="bg-[#d8c594] h-full w-[100%] rounded-full"></div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs font-['JetBrains_Mono'] text-[#574a24]">
              <span>Network Storage Integrity</span>
              <span className="font-bold text-emerald-700">100% Verifiable</span>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Independent Network Notice Callout */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="p-6 rounded-2xl bg-[#fff8ef] border border-[#d8c594] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#fdedc0] text-[#574a24] flex items-center justify-center shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-['Manrope'] font-bold text-sm text-[#221b01]">
                Independent Network Notice
              </h4>
              <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] leading-relaxed">
                Wildfox is an open-source decentralized streaming interface operating on the Shelby Protocol and Aptos testnet. It is community built and not an official service of the Shelby core team.
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('docs')}
            className="shrink-0 px-4 py-2 rounded-xl bg-[#ffffff] hover:bg-[#fdedc0] border border-[#cec6b7] text-xs font-['Manrope'] font-bold text-[#3f330f] transition-colors"
          >
            Learn How It Works
          </button>
        </div>
      </section>

    </div>
  );
};
