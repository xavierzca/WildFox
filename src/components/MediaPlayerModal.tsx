import React, { useRef, useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { formatAddress, getAptosExplorerTxUrl } from '../services/aptosService';
import { 
  Play, Pause, Volume2, VolumeX, Maximize, X, Heart, 
  ExternalLink, ShieldCheck, HardDrive, Radio, Clock, Eye, 
  Share2, Check, Sparkles, User
} from 'lucide-react';

export const MediaPlayerModal: React.FC = () => {
  const { 
    activeTransmission, 
    closePlayer, 
    openTipModal, 
    recordView, 
    addToast 
  } = useApp();

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [copiedAddress, setCopiedAddress] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [viewTracked, setViewTracked] = useState<boolean>(false);

  // Playback timer to count real view after >= 3 seconds of active playback
  const playTimeCounterRef = useRef<number>(0);

  useEffect(() => {
    playTimeCounterRef.current = 0;
    setViewTracked(false);
    setIsPlaying(true);
  }, [activeTransmission?.id]);

  if (!activeTransmission) return null;

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    setCurrentTime(curr);

    // Track view once user has actively watched for >= 3 seconds
    if (!viewTracked && isPlaying && curr >= 3) {
      setViewTracked(true);
      recordView(activeTransmission.id);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration || activeTransmission.durationSeconds || 100);
      videoRef.current.play().catch(() => setIsPlaying(false));
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (newVol: number) => {
    if (!videoRef.current) return;
    videoRef.current.volume = newVol;
    setVolume(newVol);
    setIsMuted(newVol === 0);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '00:00';
    const mins = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(activeTransmission.creatorAddress);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    addToast({
      type: 'info',
      title: 'Link Copied',
      message: 'Transmission stream link copied to clipboard',
      duration: 3000,
    });
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen().catch(() => {});
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-[#221b01]/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div 
        className="w-full max-w-5xl bg-[#ffffff] border border-[#cec6b7] rounded-3xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header bar */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-[#fff8ef] border-b border-[#cec6b7]/40 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
            <div className="min-w-0">
              <h3 className="font-['Manrope'] font-bold text-sm sm:text-base text-[#221b01] truncate">
                {activeTransmission.title}
              </h3>
              <div className="flex items-center gap-2 text-xs font-['JetBrains_Mono'] text-[#574a24]">
                <span>Shelby Stream Active</span>
                <span>•</span>
                <span>{activeTransmission.shelbyMetadata.erasureScheme}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyShareLink}
              className="p-2 rounded-full bg-[#fdedc0] hover:bg-[#f7e7bb] text-[#3f330f] transition-colors text-xs flex items-center gap-1.5 px-3 font-['Manrope'] font-bold"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">Share</span>
            </button>

            <button
              onClick={closePlayer}
              className="w-9 h-9 rounded-full bg-[#fdedc0] hover:bg-[#f7e7bb] flex items-center justify-center text-[#3f330f] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Player Canvas Area */}
        <div className="relative bg-[#000000] w-full flex items-center justify-center aspect-video max-h-[52vh] group overflow-hidden select-none">
          <video
            ref={videoRef}
            src={activeTransmission.mediaUrl}
            poster={activeTransmission.thumbnailUrl}
            className="w-full h-full object-contain"
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
            onClick={togglePlay}
          />

          {/* Center Play overlay if paused */}
          {!isPlaying && (
            <button
              onClick={togglePlay}
              className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-[#f3e2ae]/90 text-[#3f330f] flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all"
            >
              <Play className="w-8 h-8 ml-1 fill-current" />
            </button>
          )}

          {/* Custom Player Controls overlay on hover */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 flex flex-col gap-2 opacity-95 group-hover:opacity-100 transition-opacity">
            
            {/* Timeline slider */}
            <input
              type="range"
              min="0"
              max={duration || 100}
              step="0.1"
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-1.5 bg-white/30 rounded-lg appearance-none cursor-pointer accent-[#f3e2ae]"
            />

            {/* Controls bottom row */}
            <div className="flex items-center justify-between text-white text-xs">
              <div className="flex items-center gap-3">
                <button 
                  onClick={togglePlay}
                  className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                </button>

                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={toggleMute}
                    className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                  >
                    {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                    className="w-16 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-[#f3e2ae] hidden sm:block"
                  />
                </div>

                <span className="font-['JetBrains_Mono'] text-white/90">
                  {formatTime(currentTime)} / {formatTime(duration || activeTransmission.durationSeconds)}
                </span>
              </div>

              <div className="flex items-center gap-3 font-['JetBrains_Mono']">
                <span className="bg-white/20 px-2 py-0.5 rounded text-[11px] font-semibold">
                  1080p Lossless
                </span>
                <button
                  onClick={toggleFullscreen}
                  className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Scrollable Media Information & Tipping Bar */}
        <div className="p-6 overflow-y-auto space-y-6 bg-[#ffffff]">
          
          {/* Main Title & Action Strip */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#cec6b7]/30">
            <div className="space-y-1">
              <h2 className="font-['Manrope'] font-extrabold text-xl sm:text-2xl text-[#221b01]">
                {activeTransmission.title}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-xs font-['Be_Vietnam_Pro'] text-[#4b463b]">
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-[#574a24]" />
                  <span className="font-bold text-[#221b01]">{activeTransmission.views.toLocaleString()}</span> views
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-[#574a24] font-semibold">
                  <Heart className="w-3.5 h-3.5 fill-current text-rose-500" />
                  <span>{activeTransmission.tipsTotalApt.toFixed(2)} APT earned</span>
                  <span className="text-[#8e7f53]">({activeTransmission.tipCount} tips)</span>
                </span>
                <span>•</span>
                <span className="bg-[#fdedc0] text-[#3f330f] px-2.5 py-0.5 rounded-full font-['Manrope'] font-bold">
                  {activeTransmission.category}
                </span>
              </div>
            </div>

            {/* Prominent Tip Creator Button */}
            <button
              onClick={() => openTipModal(activeTransmission)}
              className="bg-[#3f330f] hover:bg-[#574a24] text-[#ffffff] px-6 py-3 rounded-full font-['Manrope'] font-bold text-sm sm:text-base shadow-md transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 shrink-0"
            >
              <Heart className="w-4 h-4 fill-current text-rose-400" />
              <span>Tip Creator in APT</span>
            </button>
          </div>

          {/* Creator Profile Card */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-[#fff8ef] border border-[#cec6b7]/40">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#fdedc0] border border-[#cec6b7]/50 overflow-hidden flex items-center justify-center shrink-0">
                <img 
                  src={activeTransmission.creatorAvatar || "https://lh3.googleusercontent.com/aida/AP1WRLvFQylmz7hK-l1JqaiXC4FUKT_IYkHpOQ29NNLE-cKEZNKgRtbEZPc1iPNsNiY2XOECP_bAblJaVynNtZUIL4yaGCq89juJf0wi8iCGnnq_6IWLW3vT3A6BU-52NIzwVham9Y8ceWRzCJ5LpnmLDa5ldmXx4FJqWkdrTHU4T3aOWNMjk26Fka1Nl-YSrxsA9VLjZUzy161tf7nNdI7tX99QNPuPyWRfW0V-RIKf_QXmak7YuKwFKANbGJcl"}
                  alt={activeTransmission.creatorName || 'Creator'}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-['Manrope'] font-bold text-sm text-[#221b01]">
                    {activeTransmission.creatorName || 'Decentralized Creator'}
                  </h4>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full font-['JetBrains_Mono']">
                    Verified
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-['JetBrains_Mono'] text-[#4b463b] mt-0.5">
                  <span>{formatAddress(activeTransmission.creatorAddress)}</span>
                  <button 
                    onClick={copyAddress}
                    className="p-1 text-[#574a24] hover:text-[#221b01]"
                    title="Copy Address"
                  >
                    {copiedAddress ? <Check className="w-3 h-3 text-emerald-600" /> : <ShieldCheck className="w-3 h-3" />}
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => openTipModal(activeTransmission)}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#ffffff] hover:bg-[#fdedc0] border border-[#cec6b7] text-xs font-['Manrope'] font-bold text-[#3f330f] transition-colors"
            >
              <Heart className="w-3.5 h-3.5 fill-current text-rose-500" />
              <span>Send Tip</span>
            </button>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="font-['Manrope'] font-bold text-xs uppercase tracking-wider text-[#4b463b]">
              Descriptor Log
            </h4>
            <p className="font-['Be_Vietnam_Pro'] text-sm text-[#221b01] leading-relaxed">
              {activeTransmission.description}
            </p>
          </div>

          {/* Shelby Storage Proof Metadata Box */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#fff8ef] border border-[#cec6b7]/50 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-[#574a24]" />
                <h4 className="font-['Manrope'] font-bold text-xs uppercase tracking-wider text-[#221b01]">
                  Shelby Protocol Storage Verification
                </h4>
              </div>
              <span className="text-[11px] font-['JetBrains_Mono'] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Merkle Verified
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-['JetBrains_Mono']">
              <div className="p-2.5 rounded-xl bg-[#ffffff] border border-[#cec6b7]/30">
                <span className="text-[#4b463b] block text-[10px] uppercase">Shelby Blob ID</span>
                <span className="text-[#221b01] font-bold truncate block">
                  {activeTransmission.shelbyMetadata.blobId}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[#ffffff] border border-[#cec6b7]/30">
                <span className="text-[#4b463b] block text-[10px] uppercase">Erasure Coding Scheme</span>
                <span className="text-[#574a24] font-bold block">
                  {activeTransmission.shelbyMetadata.erasureScheme}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[#ffffff] border border-[#cec6b7]/30">
                <span className="text-[#4b463b] block text-[10px] uppercase">Chunkset Merkle Root</span>
                <span className="text-[#221b01] truncate block text-[11px]">
                  {activeTransmission.shelbyMetadata.merkleRoot}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[#ffffff] border border-[#cec6b7]/30 flex items-center justify-between">
                <div>
                  <span className="text-[#4b463b] block text-[10px] uppercase">Aptos Testnet Registry</span>
                  <span className="text-emerald-700 font-bold block text-[11px]">Confirmed</span>
                </div>
                {activeTransmission.shelbyMetadata.txHash && (
                  <a
                    href={getAptosExplorerTxUrl(activeTransmission.shelbyMetadata.txHash)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 bg-[#fdedc0] hover:bg-[#f7e7bb] rounded-lg text-[#3f330f] transition-colors"
                    title="View on Aptos Explorer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
