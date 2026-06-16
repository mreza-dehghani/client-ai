import { useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from './store';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ChatWindow from './components/ChatWindow';
import SettingsPanel from './components/SettingsPanel';

export default function App() {
  const { token } = useSelector((state: RootState) => state.auth);
  const [authPage, setAuthPage] = useState<'login' | 'register'>('login');
  const [showSettings, setShowSettings] = useState(false);

  if (!token) {
    if (authPage === 'register') {
      return <RegisterPage onSwitch={() => setAuthPage('login')} />;
    }
    return <LoginPage onSwitch={() => setAuthPage('register')} />;
  }

  return (
    <div className="h-screen flex flex-col bg-zinc-950 text-white">
      <header className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900">
        <h1 className="text-lg font-bold tracking-tight">AI Client</h1>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="text-zinc-400 hover:text-white text-sm transition-colors"
        >
          {showSettings ? 'Close' : 'Settings'}
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {showSettings && (
          <div className="w-72 border-r border-zinc-800 p-4 overflow-y-auto shrink-0">
            <SettingsPanel />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <ChatWindow />
        </div>
      </div>
    </div>
  );
}
