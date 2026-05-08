import { useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import useChatbot from '../../hooks/useChatbot.js';
import ChatbotWindow from './ChatbotWindow.jsx';

function ChatbotButton() {
  const [open, setOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const previousMessageCount = useRef(0);
  const chatbot = useChatbot();

  useEffect(() => {
    if (open) {
      setUnreadCount(0);
    }
  }, [open]);

  useEffect(() => {
    const latestMessage = chatbot.messages.at(-1);
    if (
      !open
      && chatbot.messages.length > previousMessageCount.current
      && latestMessage?.role === 'assistant'
    ) {
      setUnreadCount((count) => count + 1);
    }
    previousMessageCount.current = chatbot.messages.length;
  }, [open, chatbot.messages]);

  return (
    <>
      {open && (
        <ChatbotWindow
          onClose={() => setOpen(false)}
          messages={chatbot.messages}
          isTyping={chatbot.isTyping}
          sendMessage={chatbot.sendMessage}
          clearChat={chatbot.clearChat}
        />
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={`fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 text-white shadow-panel transition duration-300 hover:scale-105 hover:shadow-2xl ${
          open ? 'rotate-6 scale-95' : 'rotate-0 scale-100'
        }`}
        aria-label={open ? 'Close chatbot' : 'Open chatbot'}
        title={open ? 'Close chatbot' : 'Open chatbot'}
      >
        <MessageCircle size={24} />
        {!open && unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white ring-2 ring-white dark:ring-gray-950">
            {unreadCount}
          </span>
        )}
      </button>
    </>
  );
}

export default ChatbotButton;
