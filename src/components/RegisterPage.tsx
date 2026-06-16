import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { registerStart, clearAuthError } from '../store/slices/authSlice';

interface Props {
  onSwitch: () => void;
}

export default function RegisterPage({ onSwitch }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');

    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }
    if (password.length < 4) {
      setLocalError('Password must be at least 4 characters');
      return;
    }
    if (!username.trim() || loading) return;

    dispatch(registerStart({ username: username.trim(), password }));
  };

  const displayError = localError || error;

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4">
      <div className="w-full max-w-sm">
        <div className="bg-zinc-900 rounded-2xl p-8 shadow-xl border border-zinc-800">
          <h1 className="text-2xl font-bold text-white text-center mb-1">
            AI Client
          </h1>
          <p className="text-zinc-400 text-sm text-center mb-6">
            Create a new account
          </p>

          {displayError && (
            <div
              className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-2.5 mb-4 cursor-pointer"
              onClick={() => {
                setLocalError('');
                dispatch(clearAuthError());
              }}
            >
              {displayError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 text-sm border border-zinc-700 focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Choose a username"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 text-sm border border-zinc-700 focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Choose a password"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 text-sm border border-zinc-700 focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Repeat password"
              />
            </div>

            <button
              type="submit"
              disabled={
                loading || !username.trim() || !password.trim() || !confirmPassword.trim()
              }
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-medium rounded-lg px-4 py-2.5 text-sm transition-colors"
            >
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>

          <p className="text-zinc-500 text-xs text-center mt-5">
            Already have an account?{' '}
            <button
              onClick={onSwitch}
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
