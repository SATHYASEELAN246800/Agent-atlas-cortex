import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { DashboardShell } from './components/DashboardShell';

export function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  return (
    <div className="min-h-screen bg-[#05070d] text-gray-100 font-sans selection:bg-purple-500 selection:text-white">
      {view === 'landing' ? (
        <LandingPage onLaunchAgentDock={() => setView('dashboard')} />
      ) : (
        <DashboardShell onBackToLanding={() => setView('landing')} />
      )}
    </div>
  );
}

export default App;
