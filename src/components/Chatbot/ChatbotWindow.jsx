import { useEffect, useRef, useState } from 'react';
import { Send, Trash2, X } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext.jsx';

const suggestions = [
  'Where is the ISS right now?',
  'How fast is the ISS moving?',
  'What are today\'s top news?',
  'Who is in space right now?',
];

function TypingIndicator() {
  return (
    <div className="flex w-fit gap-1 rounded-md bg-gray-100 px-3 py-2 dark:bg-gray-800">
      {[0, 1, 2].map((item) => (
        <span
          key={item}
          className="h-2 w-2 animate-bounce rounded-full bg-gray-400"
          style={{ animationDelay: `${item * 120}ms` }}
        />
      ))}
    </div>
  );
}

function ChatbotWindow({ onClose, messages, isTyping, sendMessage, clearChat }) {
  const { dashboardContext } = useDashboard();
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  function submitText(text) {
    const content = text.trim();
    if (!content) return;
    sendMessage(content, dashboardContext);
    setDraft('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    submitText(draft);
  }

  return (
    <section className="fixed inset-0 z-50 flex h-dvh w-screen flex-col border border-gray-200 bg-white shadow-panel dark:border-gray-800 dark:bg-gray-900 sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[500px] sm:w-[400px] sm:rounded-md">
      <header className="flex items-start justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-800">
        <div>
          <h3 className="font-semibold text-gray-950 dark:text-white">AI Assistant</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">Answers based on dashboard data only</p>
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={clearChat}
            className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-950 dark:hover:bg-gray-800 dark:hover:text-white"
            aria-label="Clear chat"
            title="Clear chat"
          >
            <Trash2 size={17} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-950 dark:hover:bg-gray-800 dark:hover:text-white"
            aria-label="Close chatbot"
            title="Close chatbot"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      <div className="chat-scroll flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="space-y-2">
            {suggestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => submitText(question)}
                className="block w-full rounded-md border border-gray-200 px-3 py-2 text-left text-sm text-gray-700 transition hover:border-purple-300 hover:bg-purple-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                {question}
              </button>
            ))}
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[85%] rounded-md px-3 py-2 text-sm leading-5 ${
              message.role === 'user'
                ? 'ml-auto bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100'
            }`}
          >
            {message.content}
          </div>
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 border-t border-gray-200 p-3 dark:border-gray-800">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="min-w-0 flex-1 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-950 outline-none ring-purple-500 focus:ring-2 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
          placeholder="Ask about dashboard data"
        />
        <button
          type="submit"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-blue-600 text-white hover:bg-blue-700"
          aria-label="Send message"
          title="Send message"
        >
          <Send size={17} />
        </button>
      </form>
    </section>
  );
}

export default ChatbotWindow;
