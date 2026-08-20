import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import { useWalletAccount } from '../context/WalletContext';
import { formatAddress, getAptosExplorerTxUrl } from '../services/aptosService';
import { Transmission } from '../types';
import { 
  Play, Radio, Search, Filter, Heart, Upload, Trash2, 
  ShieldCheck, HardDrive, Clock, Eye, AlertCircle, Loader2, 
  ExternalLink, Sparkles, User, Lock, CheckCircle2, ChevronRight 
} from 'lucide-react';

const CATEGORIES = ['All', 'Music', 'Tech', 'Podcast', 'Art', 'Design', 'Documentary'];

export const DashboardView: React.FC = () => {
  const { 
    transmissions, 
    activeTab, 
    setActiveTab, 
    openPlayer, 
    openTipModal, 
    setUploadModalOpen,
    removeTransmission,
    addToast,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory
  } = useApp();

  const { signMessage, signAndSubmitTransaction } = useWallet();
  const { connected, address, balanceApt, connect } = useWalletAccount();

  // Internal tab state within Discovery Deck
  const [currentDeckTab, setCurrentDeckTab] = useState<'watch' | 'uploads'>(
    activeTab === 'uploads' ? 'uploads' : 'watch'
  );

  // Deletion state
  const [deletingTransmission, setDeletingTransmission] = useState<Transmission | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [deleteError, setDeleteError] = useState<string>('');

  // Sync with main activeTab if it changes
  React.useEffect(() => {
    if (activeTab === 'uploads') {
      setCurrentDeckTab('uploads');
    } else if (activeTab === 'watch') {
      setCurrentDeckTab('watch');
    }
  }, [activeTab]);

  const featuredTransmission = transmissions.length > 0 ? transmissions[0] : null;

  // Filtered transmissions for Watch tab
  const filteredTransmissions = transmissions.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category.toLowerCase() === selectedCategory.toLowerCase() || item.tags.some(t => t.toLowerCase() === selectedCategory.toLowerCase());
    const matchesSearch = !searchQuery.trim() || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.creatorAddress.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // User uploaded transmissions strictly isolated to the connected wallet
  const userUploads = transmissions.filter((t) => {
    if (!connected || !address) return false;
    return t.creatorAddress.toLowerCase() === address.toLowerCase();
  });

  // Handle deletion requiring real wallet confirmation
  const handleConfirmDelete = async () => {
    if (!deletingTransmission) return;
    setIsDeleting(true);
    setDeleteError('');

    try {
      if (!connected || !address || deletingTransmission.creatorAddress.toLowerCase() !== address.toLowerCase()) {
        throw new Error('Only the creator wallet that published this transmission can delete it');
      }

      // Prompt wallet signature to authorize deletion
      if (signMessage) {
        await signMessage({
          message: `Authorize removal of Shelby Transmission Blob ${deletingTransmission.shelbyMetadata.blobId} on Aptos Testnet`,
          nonce: Date.now().toString(),
        });
      } else if (signAndSubmitTransaction) {
        await signAndSubmitTransaction({
          data: {
            function: '0x1::aptos_account::transfer',
            functionArguments: ['0x1', '100'],
          }
        });
      }

      removeTransmission(deletingTransmission.id);

      addToast({
        type: 'success',
        title: 'Transmission Deleted',
        message: `"${deletingTransmission.title}" removed with wallet confirmation`,
        duration: 5000,
      });

      setDeletingTransmission(null);

    } catch (err: any) {
      console.warn('Delete canceled or failed:', err);
      setDeleteError(err?.message || 'Deletion authorization failed');
      addToast({
        type: 'error',
        title: 'Delete Canceled',
        message: err?.message || 'Wallet signature rejected. Deletion aborted.',
        duration: 6000,
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-8 space-y-10 animate-in fade-in duration-200">
      
      {/* 1. Header & Tab Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#cec6b7]/40 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-['Manrope'] font-bold text-[#574a24] uppercase tracking-wider">
            <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
            <span>Decentralized Transmissions</span>
          </div>
          <h1 className="font-['Manrope'] font-black text-3xl sm:text-4xl text-[#221b01]">
            Discovery Deck
          </h1>
          <p className="font-['Be_Vietnam_Pro'] text-sm sm:text-base text-[#4b463b] max-w-2xl">
            Tune into decentralized frequencies. Explore curated visualscapes or manage your own broadcast transmissions.
          </p>
        </div>

        {/* Tab Switcher Pills */}
        <div className="inline-flex bg-[#fff3d4] p-1.5 rounded-full border border-[#cec6b7]/60 shadow-sm shrink-0">
          <button
            onClick={() => {
              setCurrentDeckTab('watch');
              setActiveTab('watch');
            }}
            className={`px-6 py-2.5 rounded-full font-['Manrope'] font-bold text-sm transition-all ${
              currentDeckTab === 'watch'
                ? 'bg-[#3f330f] text-[#ffffff] shadow-sm'
                : 'text-[#4b463b] hover:text-[#221b01]'
            }`}
          >
            Watch
          </button>

          <button
            onClick={() => {
              if (!connected) {
                connect('Petra').catch(() => {});
              }
              setCurrentDeckTab('uploads');
              setActiveTab('uploads');
            }}
            className={`px-6 py-2.5 rounded-full font-['Manrope'] font-bold text-sm transition-all ${
              currentDeckTab === 'uploads'
                ? 'bg-[#3f330f] text-[#ffffff] shadow-sm'
                : 'text-[#4b463b] hover:text-[#221b01]'
            }`}
          >
            My Uploads
          </button>
        </div>
      </div>

      {/* 2. WATCH TAB CONTENT */}
      {currentDeckTab === 'watch' && (
        <div className="space-y-12 animate-in fade-in duration-200">
          
          {/* Featured Transmission Player Card */}
          {featuredTransmission ? (
            <div 
              onClick={() => openPlayer(featuredTransmission)}
              className="group relative bg-[#ffffff] rounded-3xl border border-[#cec6b7]/70 shadow-xl overflow-hidden cursor-pointer hover:border-[#574a24] transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                
                {/* Visual Video Poster (7 cols) */}
                <div className="lg:col-span-7 relative aspect-video lg:aspect-auto min-h-[300px] sm:min-h-[380px] bg-black overflow-hidden flex items-center justify-center">
                  <img 
                    src={featuredTransmission.thumbnailUrl} 
                    alt={featuredTransmission.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Overlays */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-rose-600 text-white font-['Manrope'] font-extrabold text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                      <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                      <span>STREAMING</span>
                    </span>
                    <span className="bg-black/60 backdrop-blur-md text-white font-['Manrope'] font-bold text-xs px-3 py-1 rounded-full">
                      FEATURED
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md text-white font-['JetBrains_Mono'] text-xs px-3 py-1 rounded-md">
                    Clay Code (16,10) • Lossless
                  </div>

                  {/* Big Play Button */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#f3e2ae] text-[#3f330f] flex items-center justify-center shadow-2xl group-hover:scale-110 active:scale-95 transition-all">
                      <Play className="w-8 h-8 fill-current ml-1" />
                    </div>
                  </div>
                </div>

                {/* Right Info Pane (5 cols) */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[#ffffff]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="bg-[#fdedc0] text-[#3f330f] font-['Manrope'] font-bold text-xs px-3 py-1 rounded-full">
                        {featuredTransmission.category}
                      </span>
                      <span className="font-['JetBrains_Mono'] text-xs text-[#574a24] font-semibold">
                        {featuredTransmission.views.toLocaleString()} Views
                      </span>
                    </div>

                    <h2 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#221b01] group-hover:text-[#574a24] transition-colors leading-snug">
                      {featuredTransmission.title}
                    </h2>

                    <p className="font-['Be_Vietnam_Pro'] text-sm text-[#4b463b] leading-relaxed line-clamp-3">
                      {featuredTransmission.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-[#cec6b7]/30">
                    <div className="flex items-center justify-between text-xs font-['Be_Vietnam_Pro'] text-[#4b463b]">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#fdedc0] overflow-hidden">
                          <img src={featuredTransmission.creatorAvatar} alt="Creator" className="w-full h-full object-cover" />
                        </div>
                        <span className="font-['JetBrains_Mono'] font-bold text-[#221b01]">
                          {formatAddress(featuredTransmission.creatorAddress)}
                        </span>
                      </div>
                      <span className="font-['JetBrains_Mono'] text-[#574a24] font-semibold">
                        {featuredTransmission.duration}
                      </span>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openPlayer(featuredTransmission);
                        }}
                        className="flex-1 bg-[#3f330f] hover:bg-[#574a24] text-[#ffffff] font-['Manrope'] font-bold text-sm py-3 rounded-full shadow transition-all flex items-center justify-center gap-2"
                      >
                        <Play className="w-4 h-4 fill-current text-[#f3e2ae]" />
                        <span>Tune In Now</span>
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openTipModal(featuredTransmission);
                        }}
                        className="p-3 bg-[#fff8ef] hover:bg-rose-50 text-rose-600 border border-[#cec6b7] hover:border-rose-300 rounded-full transition-colors shrink-0"
                        title="Send APT Tip"
                      >
                        <Heart className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          ) : (
            <div className="p-12 text-center bg-[#fff8ef] border border-[#d8c594] rounded-3xl space-y-4">
              <Radio className="w-12 h-12 text-[#574a24] mx-auto" />
              <div className="space-y-1">
                <h3 className="font-['Manrope'] font-black text-2xl text-[#221b01]">
                  Decentralized Stream Network
                </h3>
                <p className="font-['Be_Vietnam_Pro'] text-sm text-[#4b463b] max-w-md mx-auto">
                  No active broadcasts found on the network yet. Be the first creator to deploy video or audio media to Shelby Protocol.
                </p>
              </div>
              <button
                onClick={() => setUploadModalOpen(true)}
                className="bg-[#3f330f] hover:bg-[#574a24] text-[#ffffff] font-['Manrope'] font-bold text-sm px-6 py-3 rounded-full shadow transition-all inline-flex items-center gap-2"
              >
                <Upload className="w-4 h-4 text-[#f3e2ae]" />
                <span>Initialize First Broadcast</span>
              </button>
            </div>
          )}

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Category Chips */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full font-['Manrope'] font-bold text-xs shrink-0 transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#3f330f] text-[#ffffff] shadow-sm'
                      : 'bg-[#fff3d4] hover:bg-[#fdedc0] text-[#4b463b] border border-[#cec6b7]/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#574a24] absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search frequencies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#ffffff] border border-[#cec6b7] focus:outline-none focus:ring-2 focus:ring-[#574a24] text-xs font-['Be_Vietnam_Pro'] text-[#221b01]"
              />
            </div>
          </div>

          {/* Transmissions Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-['Manrope'] font-extrabold text-xl text-[#221b01]">
                Trending Transmissions
              </h3>
              <span className="font-['JetBrains_Mono'] text-xs text-[#574a24]">
                {filteredTransmissions.length} Available
              </span>
            </div>

            {filteredTransmissions.length === 0 ? (
              <div className="p-12 text-center bg-[#fff8ef] rounded-3xl border border-[#cec6b7]/50 space-y-3">
                <Search className="w-8 h-8 text-[#574a24] mx-auto opacity-50" />
                <h4 className="font-['Manrope'] font-bold text-base text-[#221b01]">
                  No matching transmissions found
                </h4>
                <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b]">
                  {transmissions.length === 0
                    ? 'No transmissions have been published to the network yet'
                    : 'Try adjusting your search query or category filter'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredTransmissions.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => openPlayer(item)}
                    className="group bg-[#ffffff] rounded-3xl p-3 border border-[#cec6b7]/60 hover:border-[#574a24] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {/* Thumbnail with real duration */}
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
                        <img 
                          src={item.thumbnailUrl} 
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        <div className="absolute top-2.5 left-2.5 bg-[#fdedc0]/90 backdrop-blur-sm text-[#3f330f] font-['Manrope'] font-bold text-[11px] px-2.5 py-0.5 rounded-full">
                          {item.category}
                        </div>

                        {/* Real detected duration badge */}
                        <div className="absolute bottom-2.5 right-2.5 bg-black/75 backdrop-blur-sm text-white font-['JetBrains_Mono'] text-[11px] px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{item.duration}</span>
                        </div>

                        {/* Hover play icon */}
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-200">
                          <div className="w-10 h-10 rounded-full bg-[#f3e2ae] text-[#3f330f] flex items-center justify-center shadow-lg">
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          </div>
                        </div>
                      </div>

                      {/* Title */}
                      <div>
                        <h4 className="font-['Manrope'] font-bold text-sm text-[#221b01] group-hover:text-[#574a24] transition-colors line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] line-clamp-2 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Strip */}
                    <div className="pt-3 mt-3 border-t border-[#cec6b7]/30 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-[#4b463b] font-['JetBrains_Mono']">
                        <span className="font-bold text-[#221b01]">{formatAddress(item.creatorAddress)}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 text-[#574a24] font-['JetBrains_Mono'] text-[11px]">
                          <Eye className="w-3 h-3" />
                          <span>{item.views.toLocaleString()}</span>
                        </span>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openTipModal(item);
                          }}
                          className="p-1 rounded-full bg-[#fff8ef] hover:bg-rose-50 text-rose-600 border border-[#cec6b7]/50 hover:border-rose-300 transition-colors"
                          title="Tip Creator"
                        >
                          <Heart className="w-3 h-3 fill-current" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* 3. MY UPLOADS TAB CONTENT */}
      {currentDeckTab === 'uploads' && (
        <div className="space-y-10 animate-in fade-in duration-200">
          
          {!connected || !address ? (
            /* Connect Wallet Prompt */
            <div className="p-12 text-center bg-[#fff8ef] border border-[#d8c594] rounded-3xl max-w-xl mx-auto space-y-6 shadow-sm">
              <div className="w-16 h-16 rounded-3xl bg-[#fdedc0] text-[#574a24] mx-auto flex items-center justify-center shadow">
                <Lock className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-['Manrope'] font-extrabold text-2xl text-[#221b01]">
                  Connect Your Aptos Wallet
                </h3>
                <p className="font-['Be_Vietnam_Pro'] text-sm text-[#4b463b] leading-relaxed">
                  Connect Petra wallet to initialize broadcasts, manage your sovereign Shelby blobs, and view your on-chain APT tips.
                </p>
              </div>

              <button
                onClick={() => connect('Petra')}
                className="bg-[#3f330f] hover:bg-[#574a24] text-[#ffffff] font-['Manrope'] font-bold text-base px-8 py-3.5 rounded-full shadow-md transition-all flex items-center justify-center gap-2 mx-auto"
              >
                <span>Connect Petra Wallet</span>
              </button>
            </div>
          ) : (
            /* Connected Creator Dashboard */
            <div className="space-y-10">
              
              {/* Creator Profile Stats Card */}
              <div className="bg-[#fff3d4] border border-[#d8c594] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#3f330f] p-2 flex items-center justify-center text-[#ffffff] shadow-md shrink-0">
                    <img 
                      src="https://lh3.googleusercontent.com/aida/AP1WRLvFQylmz7hK-l1JqaiXC4FUKT_IYkHpOQ29NNLE-cKEZNKgRtbEZPc1iPNsNiY2XOECP_bAblJaVynNtZUIL4yaGCq89juJf0wi8iCGnnq_6IWLW3vT3A6BU-52NIzwVham9Y8ceWRzCJ5LpnmLDa5ldmXx4FJqWkdrTHU4T3aOWNMjk26Fka1Nl-YSrxsA9VLjZUzy161tf7nNdI7tX99QNPuPyWRfW0V-RIKf_QXmak7YuKwFKANbGJcl" 
                      alt="Creator Avatar" 
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-['Manrope'] font-extrabold text-lg sm:text-xl text-[#221b01]">
                        Creator Studio
                      </h3>
                      <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full font-['JetBrains_Mono'] flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Verified</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-['JetBrains_Mono'] text-[#4b463b]">
                      <span>{formatAddress(address)}</span>
                      <span>•</span>
                      <span className="font-bold text-[#574a24]">{balanceApt.toFixed(4)} APT</span>
                    </div>
                  </div>
                </div>

                {/* Quick Upload Button */}
                <button
                  onClick={() => setUploadModalOpen(true)}
                  className="bg-[#3f330f] hover:bg-[#574a24] text-[#ffffff] font-['Manrope'] font-bold text-sm px-6 py-3 rounded-full shadow transition-all flex items-center gap-2 shrink-0"
                >
                  <Upload className="w-4 h-4 text-[#f3e2ae]" />
                  <span>Initialize Broadcast</span>
                </button>
              </div>

              {/* Creator Active Uploads List */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-['Manrope'] font-extrabold text-xl text-[#221b01]">
                    Your Transmissions ({userUploads.length})
                  </h3>
                  <span className="text-xs font-['Be_Vietnam_Pro'] text-[#4b463b]">
                    Stored on Shelby Protocol • Signed by Petra
                  </span>
                </div>

                {userUploads.length === 0 ? (
                  <div className="p-12 text-center bg-[#ffffff] rounded-3xl border border-[#cec6b7] space-y-4">
                    <HardDrive className="w-10 h-10 text-[#574a24] mx-auto opacity-60" />
                    <div className="space-y-1">
                      <h4 className="font-['Manrope'] font-bold text-base text-[#221b01]">
                        No broadcasts deployed yet
                      </h4>
                      <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b]">
                        Upload your first video or podcast to stream directly over Shelby Protocol nodes.
                      </p>
                    </div>
                    <button
                      onClick={() => setUploadModalOpen(true)}
                      className="bg-[#3f330f] hover:bg-[#574a24] text-[#ffffff] font-['Manrope'] font-bold text-xs px-6 py-2.5 rounded-full shadow transition-all inline-flex items-center gap-2"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#f3e2ae]" />
                      <span>Upload First Transmission</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {userUploads.map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#ffffff] border border-[#cec6b7] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#574a24] transition-all shadow-sm"
                      >
                        <div 
                          onClick={() => openPlayer(item)}
                          className="flex items-center gap-4 cursor-pointer min-w-0"
                        >
                          <div className="w-16 h-16 rounded-xl bg-black overflow-hidden relative shrink-0 flex items-center justify-center">
                            <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                              <Play className="w-5 h-5 text-[#ffffff] fill-current" />
                            </div>
                          </div>

                          <div className="min-w-0 space-y-1">
                            <h4 className="font-['Manrope'] font-bold text-sm text-[#221b01] truncate">
                              {item.title}
                            </h4>
                            <div className="flex flex-wrap items-center gap-3 text-xs font-['JetBrains_Mono'] text-[#4b463b]">
                              <span className="text-[#574a24] font-semibold">{item.duration}</span>
                              <span>•</span>
                              <span>{item.views.toLocaleString()} views</span>
                              <span>•</span>
                              <span className="text-emerald-700 font-bold">{item.tipsTotalApt.toFixed(2)} APT earned</span>
                            </div>
                            <div className="text-[11px] font-['JetBrains_Mono'] text-[#8e7f53] truncate max-w-sm">
                              Blob: {item.shelbyMetadata.blobId}
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-2 shrink-0">
                          {item.shelbyMetadata.txHash && (
                            <a
                              href={getAptosExplorerTxUrl(item.shelbyMetadata.txHash)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-xl bg-[#fff8ef] hover:bg-[#fdedc0] border border-[#cec6b7]/60 text-xs font-['JetBrains_Mono'] text-[#3f330f] transition-colors flex items-center gap-1.5"
                              title="Aptos Explorer"
                            >
                              <span>Explorer</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}

                          <button
                            onClick={() => openPlayer(item)}
                            className="p-2 rounded-xl bg-[#3f330f] hover:bg-[#574a24] text-[#ffffff] text-xs font-['Manrope'] font-bold transition-colors px-3 flex items-center gap-1"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>Play</span>
                          </button>

                          {/* Delete Button (Requires Wallet Signature) */}
                          <button
                            onClick={() => setDeletingTransmission(item)}
                            className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors text-xs font-['Manrope'] font-bold flex items-center gap-1"
                            title="Delete Transmission"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      )}

      {/* 4. Delete Confirmation Modal (Wallet-Signed Required) */}
      {deletingTransmission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#221b01]/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="w-full max-w-md bg-[#ffffff] border border-[#cec6b7] rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 mx-auto flex items-center justify-center">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center space-y-2">
              <h3 className="font-['Manrope'] font-bold text-lg text-[#221b01]">
                Confirm Transmission Removal
              </h3>
              <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] leading-relaxed">
                Removing <strong className="text-[#221b01]">"{deletingTransmission.title}"</strong> requires an authorized wallet signature to un-index the Shelby Protocol blob reference.
              </p>
            </div>

            {deleteError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{deleteError}</span>
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                onClick={() => !isDeleting && setDeletingTransmission(null)}
                disabled={isDeleting}
                className="flex-1 py-3 rounded-full bg-[#fff8ef] hover:bg-[#fdedc0] border border-[#cec6b7] font-['Manrope'] font-bold text-xs text-[#3f330f] transition-colors disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="flex-1 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-['Manrope'] font-bold text-xs shadow transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Awaiting Wallet Signature</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Sign and Delete</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
