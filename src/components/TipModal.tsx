import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import { useWalletAccount } from '../context/WalletContext';
import { aptToOctas, formatAddress, getAptosExplorerTxUrl, waitForAptosTx } from '../services/aptosService';
import confetti from 'canvas-confetti';
import { Heart, X, Sparkles, ExternalLink, Loader2, AlertCircle, CheckCircle2, Coins } from 'lucide-react';

const TIP_PRESETS = [0.1, 0.5, 1.0, 2.5, 5.0];

export const TipModal: React.FC = () => {
  const { tipModalOpen, closeTipModal, tipTargetTransmission, recordTip, addToast } = useApp();
  const { connected, signAndSubmitTransaction } = useWallet();
  const { address, balanceApt, connect, refetchBalance } = useWalletAccount();

  const [selectedAmount, setSelectedAmount] = useState<number>(0.5);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [txStatus, setTxStatus] = useState<'idle' | 'signing' | 'confirming' | 'success' | 'error'>('idle');
  const [confirmedTxHash, setConfirmedTxHash] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  if (!tipModalOpen || !tipTargetTransmission) return null;

  const currentAmount = customAmount ? parseFloat(customAmount) || 0 : selectedAmount;
  const octasAmount = aptToOctas(currentAmount);

  const handleSendTip = async () => {
    if (!connected || !address) {
      try {
        await connect('Petra');
      } catch (err) {
        setErrorMessage('Please connect your Petra wallet on Aptos Testnet to send tips');
        return;
      }
    }

    if (currentAmount <= 0) {
      setErrorMessage('Please specify an amount greater than 0 APT');
      setTxStatus('error');
      return;
    }

    setIsSubmitting(true);
    setTxStatus('signing');
    setErrorMessage('');

    try {
      // Prompt wallet with 0x1::aptos_account::transfer with EXACTLY 2 arguments:
      // 1: recipient address
      // 2: amount in octas
      const recipient = tipTargetTransmission.creatorAddress;
      
      const response: any = await signAndSubmitTransaction({
        data: {
          function: '0x1::aptos_account::transfer',
          functionArguments: [recipient, octasAmount],
        }
      });

      const txHash = response?.hash || (typeof response === 'string' ? response : '');
      if (!txHash) {
        throw new Error('Transaction signature was cancelled or aborted');
      }

      setTxStatus('confirming');
      setConfirmedTxHash(txHash);

      await waitForAptosTx(txHash);

      setTxStatus('success');

      // Trigger Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#f3e2ae', '#574a24', '#3f330f', '#10b981'],
        });
      } catch (e) {
        // ignore
      }

      // Record tip in application state
      recordTip({
        id: 'tip_' + Date.now(),
        transmissionId: tipTargetTransmission.id,
        transmissionTitle: tipTargetTransmission.title,
        senderAddress: address,
        recipientAddress: tipTargetTransmission.creatorAddress,
        amountApt: currentAmount,
        amountOctas: octasAmount,
        txHash: txHash,
        timestamp: Date.now(),
        note: note.trim() || undefined,
      });

      addToast({
        type: 'success',
        title: 'Tip Confirmed on Aptos Testnet',
        message: `Sent ${currentAmount} APT to ${formatAddress(tipTargetTransmission.creatorAddress)}`,
        txHash: txHash,
        duration: 8000,
      });

      refetchBalance();

    } catch (err: any) {
      console.error('Tipping error:', err);
      setTxStatus('error');
      setErrorMessage(err?.message || 'Transaction failed or was canceled');
      addToast({
        type: 'error',
        title: 'Tip Transaction Not Completed',
        message: err?.message || 'Transaction was canceled or could not be verified',
        duration: 6000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#221b01]/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg bg-[#ffffff] border border-[#cec6b7] rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#cec6b7]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#fdedc0] flex items-center justify-center text-[#574a24]">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="font-['Manrope'] font-bold text-lg text-[#221b01]">
                Tip Transmission Creator
              </h3>
              <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b]">
                Direct peer-to-peer APT transfer via Aptos smart contract
              </p>
            </div>
          </div>

          <button
            onClick={closeTipModal}
            className="w-8 h-8 rounded-full bg-[#fff8ef] hover:bg-[#fdedc0] flex items-center justify-center text-[#4b463b] hover:text-[#221b01] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Recipient Details */}
        <div className="p-4 rounded-2xl bg-[#fff8ef] border border-[#cec6b7]/40 space-y-2">
          <div className="flex items-center justify-between text-xs font-['Be_Vietnam_Pro'] text-[#4b463b]">
            <span>Recipient Transmission</span>
            <span className="font-semibold text-[#221b01] truncate max-w-[200px]">
              {tipTargetTransmission.title}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs font-['JetBrains_Mono']">
            <span className="text-[#4b463b]">Creator Wallet</span>
            <span className="text-[#574a24] font-bold">
              {formatAddress(tipTargetTransmission.creatorAddress)}
            </span>
          </div>
        </div>

        {/* Success View */}
        {txStatus === 'success' ? (
          <div className="py-6 text-center space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            
            <div className="space-y-1">
              <h4 className="font-['Manrope'] font-bold text-xl text-[#221b01]">
                Tip Confirmed
              </h4>
              <p className="font-['Be_Vietnam_Pro'] text-sm text-[#4b463b]">
                Successfully sent <span className="font-bold text-[#221b01]">{currentAmount} APT</span> directly to creator.
              </p>
            </div>

            {confirmedTxHash && (
              <div className="pt-2">
                <a
                  href={getAptosExplorerTxUrl(confirmedTxHash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fdedc0] hover:bg-[#f7e7bb] text-[#3f330f] font-['JetBrains_Mono'] text-xs font-bold transition-all shadow-sm"
                >
                  <span>View on Aptos Explorer</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <button
              onClick={closeTipModal}
              className="w-full mt-4 bg-[#3f330f] text-[#ffffff] font-['Manrope'] font-bold py-3 rounded-full hover:bg-[#574a24] transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          /* Form View */
          <div className="space-y-5">
            
            {/* Amount Selection */}
            <div className="space-y-2">
              <label className="block font-['Manrope'] font-bold text-xs uppercase tracking-wider text-[#4b463b]">
                Select Micro-Tip Amount in APT
              </label>
              
              <div className="grid grid-cols-5 gap-2">
                {TIP_PRESETS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount('');
                    }}
                    className={`py-2.5 rounded-xl font-['Manrope'] font-bold text-sm transition-all ${
                      selectedAmount === amt && !customAmount
                        ? 'bg-[#3f330f] text-[#ffffff] shadow-sm'
                        : 'bg-[#fff8ef] hover:bg-[#fdedc0] text-[#3f330f] border border-[#cec6b7]/50'
                    }`}
                  >
                    {amt}
                  </button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="mt-2 relative">
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="Or enter custom amount in APT"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                  }}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#fff8ef] border border-[#cec6b7] focus:outline-none focus:ring-2 focus:ring-[#574a24] font-['JetBrains_Mono'] text-sm text-[#221b01]"
                />
                <span className="absolute right-4 top-2.5 text-xs font-['Manrope'] font-bold text-[#4b463b]">
                  APT
                </span>
              </div>
            </div>

            {/* Note input */}
            <div className="space-y-1.5">
              <label className="block font-['Manrope'] font-bold text-xs uppercase tracking-wider text-[#4b463b]">
                Add Creator Note Optional
              </label>
              <input
                type="text"
                maxLength={80}
                placeholder="Love the stream, keep building!"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#fff8ef] border border-[#cec6b7] focus:outline-none focus:ring-2 focus:ring-[#574a24] font-['Be_Vietnam_Pro'] text-sm text-[#221b01]"
              />
            </div>

            {/* Conversion Details */}
            <div className="p-3 bg-[#fdedc0]/60 rounded-xl flex items-center justify-between text-xs font-['JetBrains_Mono'] text-[#4b463b]">
              <span>On-Chain Conversion</span>
              <span className="font-bold text-[#221b01]">
                {Number(octasAmount).toLocaleString()} Octas
              </span>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSendTip}
              disabled={isSubmitting || currentAmount <= 0}
              className="w-full bg-[#3f330f] hover:bg-[#574a24] disabled:opacity-60 text-[#ffffff] font-['Manrope'] font-bold py-3.5 rounded-full shadow-md transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#f3e2ae]" />
                  <span>
                    {txStatus === 'signing' ? 'Awaiting Petra Wallet Approval' : 'Confirming on Aptos Testnet'}
                  </span>
                </>
              ) : (
                <>
                  <Heart className="w-4 h-4 fill-current text-rose-400" />
                  <span>Send {currentAmount} APT Tip</span>
                </>
              )}
            </button>

            <div className="text-center font-['Be_Vietnam_Pro'] text-[11px] text-[#4b463b]">
              Direct wallet-to-wallet transfer on Aptos Testnet with zero platform fees
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
