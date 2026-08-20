import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Transmission, TipRecord, ToastMessage } from '../types';
import { INITIAL_TRANSMISSIONS } from '../data/initialTransmissions';

interface AppContextType {
  transmissions: Transmission[];
  tips: TipRecord[];
  activeTransmission: Transmission | null;
  isPlaying: boolean;
  activeTab: 'home' | 'watch' | 'uploads' | 'docs';
  uploadModalOpen: boolean;
  tipModalOpen: boolean;
  tipTargetTransmission: Transmission | null;
  toasts: ToastMessage[];
  searchQuery: string;
  selectedCategory: string;
  
  // Navigation & modals
  setActiveTab: (tab: 'home' | 'watch' | 'uploads' | 'docs') => void;
  openPlayer: (transmission: Transmission) => void;
  closePlayer: () => void;
  setUploadModalOpen: (open: boolean) => void;
  openTipModal: (transmission: Transmission) => void;
  closeTipModal: () => void;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (cat: string) => void;
  
  // Platform actions
  addTransmission: (transmission: Transmission) => void;
  removeTransmission: (id: string) => void;
  recordTip: (tip: TipRecord) => void;
  recordView: (transmissionId: string) => void;
  
  // Toast notifications
  addToast: (toast: Omit<ToastMessage, 'id'>) => string;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const TRANSMISSIONS_STORAGE_KEY = 'wildfox_transmissions_v1';
const TIPS_STORAGE_KEY = 'wildfox_tips_v1';
const VIEWED_SESSIONS_KEY = 'wildfox_viewed_sessions_v1';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transmissions, setTransmissions] = useState<Transmission[]>(() => {
    try {
      const saved = localStorage.getItem(TRANSMISSIONS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_TRANSMISSIONS;
  });

  const [tips, setTips] = useState<TipRecord[]>(() => {
    try {
      const saved = localStorage.getItem(TIPS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [activeTab, setActiveTab] = useState<'home' | 'watch' | 'uploads' | 'docs'>('home');
  const [activeTransmission, setActiveTransmission] = useState<Transmission | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [uploadModalOpen, setUploadModalOpen] = useState<boolean>(false);
  const [tipModalOpen, setTipModalOpen] = useState<boolean>(false);
  const [tipTargetTransmission, setTipTargetTransmission] = useState<Transmission | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewedInSession, setViewedInSession] = useState<Set<string>>(() => {
    try {
      const saved = sessionStorage.getItem(VIEWED_SESSIONS_KEY);
      if (saved) return new Set(JSON.parse(saved));
    } catch {
      // ignore
    }
    return new Set<string>();
  });

  // Persist transmissions
  useEffect(() => {
    try {
      localStorage.setItem(TRANSMISSIONS_STORAGE_KEY, JSON.stringify(transmissions));
    } catch {
      // ignore
    }
  }, [transmissions]);

  // Persist tips
  useEffect(() => {
    try {
      localStorage.setItem(TIPS_STORAGE_KEY, JSON.stringify(tips));
    } catch {
      // ignore
    }
  }, [tips]);

  const addToast = useCallback((toast: Omit<ToastMessage, 'id'>): string => {
    const id = 'toast_' + Math.random().toString(36).slice(2, 9);
    const newToast: ToastMessage = { ...toast, id };
    setToasts((prev) => [...prev, newToast]);

    if (toast.duration !== 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, toast.duration || 5000);
    }

    return id;
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const openPlayer = useCallback((transmission: Transmission) => {
    setActiveTransmission(transmission);
    setIsPlaying(true);
  }, []);

  const closePlayer = useCallback(() => {
    setActiveTransmission(null);
    setIsPlaying(false);
  }, []);

  const openTipModal = useCallback((transmission: Transmission) => {
    setTipTargetTransmission(transmission);
    setTipModalOpen(true);
  }, []);

  const closeTipModal = useCallback(() => {
    setTipModalOpen(false);
    setTipTargetTransmission(null);
  }, []);

  const addTransmission = useCallback((newTx: Transmission) => {
    setTransmissions((prev) => [newTx, ...prev]);
  }, []);

  const removeTransmission = useCallback((id: string) => {
    setTransmissions((prev) => prev.filter((t) => t.id !== id));
    if (activeTransmission?.id === id) {
      closePlayer();
    }
  }, [activeTransmission, closePlayer]);

  const recordTip = useCallback((tip: TipRecord) => {
    setTips((prev) => [tip, ...prev]);
    setTransmissions((prev) =>
      prev.map((item) => {
        if (item.id === tip.transmissionId) {
          return {
            ...item,
            tipsTotalApt: Number((item.tipsTotalApt + tip.amountApt).toFixed(4)),
            tipCount: item.tipCount + 1,
          };
        }
        return item;
      })
    );
  }, []);

  const recordView = useCallback((transmissionId: string) => {
    if (viewedInSession.has(transmissionId)) {
      return; // only count once per session
    }

    const nextSet = new Set(viewedInSession).add(transmissionId);
    setViewedInSession(nextSet);
    try {
      sessionStorage.setItem(VIEWED_SESSIONS_KEY, JSON.stringify(Array.from(nextSet)));
    } catch {
      // ignore
    }

    setTransmissions((prev) =>
      prev.map((item) => {
        if (item.id === transmissionId) {
          return {
            ...item,
            views: item.views + 1,
          };
        }
        return item;
      })
    );
  }, [viewedInSession]);

  return (
    <AppContext.Provider
      value={{
        transmissions,
        tips,
        activeTransmission,
        isPlaying,
        activeTab,
        uploadModalOpen,
        tipModalOpen,
        tipTargetTransmission,
        toasts,
        searchQuery,
        selectedCategory,
        setActiveTab,
        openPlayer,
        closePlayer,
        setUploadModalOpen,
        openTipModal,
        closeTipModal,
        setSearchQuery,
        setSelectedCategory,
        addTransmission,
        removeTransmission,
        recordTip,
        recordView,
        addToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
