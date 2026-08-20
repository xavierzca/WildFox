import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AptosWalletWrapper } from './context/WalletContext';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { DashboardView } from './components/DashboardView';
import { DocsView } from './components/DocsView';
import { Footer } from './components/Footer';
import { MediaPlayerModal } from './components/MediaPlayerModal';
import { TipModal } from './components/TipModal';
import { UploadModal } from './components/UploadModal';
import { ToastContainer } from './components/ToastContainer';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen bg-[#fff8ef] text-[#221b01] font-['Be_Vietnam_Pro',sans-serif] flex flex-col justify-between selection:bg-[#d8c594] selection:text-[#221b01]">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Body with top padding for fixed navbar */}
      <main className="flex-1 pt-20">
        {activeTab === 'home' && <HomeView />}
        {(activeTab === 'watch' || activeTab === 'uploads') && <DashboardView />}
        {activeTab === 'docs' && <DocsView />}
      </main>

      {/* Global Modals & Player */}
      <MediaPlayerModal />
      <TipModal />
      <UploadModal />
      <ToastContainer />

      {/* Rich Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AptosWalletWrapper>
      <AppProvider>
        <MainContent />
      </AppProvider>
    </AptosWalletWrapper>
  );
}
