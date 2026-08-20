import React from 'react';
import { useApp } from '../context/AppContext';
import { getAptosExplorerTxUrl } from '../services/aptosService';
import { CheckCircle2, AlertCircle, Info, Loader2, X, ExternalLink } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto p-4 rounded-2xl shadow-xl border backdrop-blur-md transition-all animate-in fade-in slide-in-from-bottom-3 duration-300 ${
            toast.type === 'success'
              ? 'bg-[#ffffff]/95 border-emerald-300 text-[#221b01]'
              : toast.type === 'error'
              ? 'bg-[#ffffff]/95 border-rose-300 text-[#221b01]'
              : toast.type === 'loading'
              ? 'bg-[#ffffff]/95 border-[#cec6b7] text-[#221b01]'
              : 'bg-[#ffffff]/95 border-[#cec6b7] text-[#221b01]'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-0.5">
              {toast.type === 'success' && (
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              )}
              {toast.type === 'error' && (
                <div className="w-6 h-6 rounded-full bg-rose-100 flex items-center justify-center text-rose-700">
                  <AlertCircle className="w-4 h-4" />
                </div>
              )}
              {toast.type === 'loading' && (
                <div className="w-6 h-6 rounded-full bg-[#f3e2ae] flex items-center justify-center text-[#574a24]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
              )}
              {toast.type === 'info' && (
                <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                  <Info className="w-4 h-4" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-['Manrope'] font-bold text-sm text-[#221b01]">
                {toast.title}
              </h4>
              <p className="font-['Be_Vietnam_Pro'] text-xs text-[#4b463b] mt-0.5 leading-relaxed">
                {toast.message}
              </p>

              {toast.txHash && (
                <a
                  href={getAptosExplorerTxUrl(toast.txHash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-2 text-xs font-['JetBrains_Mono'] font-bold text-[#574a24] hover:text-[#3f330f] hover:underline"
                >
                  <span>View Transaction on Aptos Explorer</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="shrink-0 p-1 text-[#4b463b] hover:text-[#221b01] rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
