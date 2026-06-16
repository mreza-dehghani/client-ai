import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { setServerUrl } from '../store/slices/settingsSlice';
import { logout } from '../store/slices/authSlice';

export default function SettingsPanel() {
  const dispatch = useDispatch<AppDispatch>();
  const { serverUrl } = useSelector((state: RootState) => state.settings);
  const { username } = useSelector((state: RootState) => state.auth);

  const [localUrl, setLocalUrl] = useState(serverUrl);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    dispatch(setServerUrl(localUrl));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="space-y-4">
      <div className="bg-zinc-800 rounded-lg p-4 space-y-3">
        <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wide">
          Account
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-400">Logged in as</span>
          <span className="text-sm text-white font-medium">{username}</span>
        </div>
        <button
          onClick={handleLogout}
          className="w-full bg-red-600/20 hover:bg-red-600/30 text-red-400 text-sm font-medium rounded px-3 py-2 transition-colors border border-red-600/30"
        >
          Logout
        </button>
      </div>

      <div className="bg-zinc-800 rounded-lg p-4 space-y-3">
        <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wide">
          Server
        </h3>

        <div>
          <label className="block text-xs text-zinc-400 mb-1">Server URL</label>
          <input
            type="text"
            value={localUrl}
            onChange={(e) => setLocalUrl(e.target.value)}
            className="w-full bg-zinc-900 text-white rounded px-3 py-2 text-sm border border-zinc-700 focus:border-blue-500 focus:outline-none"
            placeholder="http://localhost:8080"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded px-3 py-2 transition-colors"
        >
          {saved ? '✓ Saved' : 'Save'}
        </button>
      </div>
    </div>
  );
}
