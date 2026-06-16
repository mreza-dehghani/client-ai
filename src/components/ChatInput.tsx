import { useState, type KeyboardEvent } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { sendMessage } from '../store/slices/chatSlice';

export default function ChatInput() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.chat);
  const [text, setText] = useState('');

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    dispatch(sendMessage(trimmed));
    setText('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-zinc-700 bg-zinc-800 p-3">
      <div className="flex items-end gap-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
          className="flex-1 bg-zinc-900 text-white rounded-lg px-3 py-2.5 text-sm border border-zinc-700 focus:border-blue-500 focus:outline-none resize-none max-h-32"
        />
        <button
          onClick={handleSend}
          disabled={loading || !text.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-600 disabled:cursor-not-allowed text-white rounded-lg px-4 py-2.5 text-sm font-medium transition-colors shrink-0"
        >
          {loading ? '...' : 'Send'}
        </button>
      </div>
    </div>
  );
}
