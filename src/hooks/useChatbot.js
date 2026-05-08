import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { clearCache, loadFromStorage, saveToStorage } from '../utils/localStorage.js';

const HF_TOKEN = import.meta.env.VITE_HF_TOKEN;
const HF_URL = 'https://router.huggingface.co/v1/chat/completions';
const STORAGE_KEY = 'chatbot_messages';

function buildSystemPrompt(dashboardContext = {}) {
  const issCrew = dashboardContext.astronauts
    ?.filter((astronaut) => astronaut.craft === 'ISS')
    .map((astronaut) => astronaut.name)
    .join(', ');
  const tiangongCrew = dashboardContext.astronauts
    ?.filter((astronaut) => astronaut.craft === 'Tiangong')
    .map((astronaut) => astronaut.name)
    .join(', ');
  const headlines = dashboardContext.articles
    ?.slice(0, 5)
    .map((article, index) => `${index + 1}. ${article.title} (${article.source?.name})`)
    .join('\n');

  return `You are a dashboard assistant. Answer questions ONLY using the data below. Be concise and direct. Never say "I can only answer" — just answer.
If truly no data exists for the question, say "That information is not in the dashboard."

LIVE DASHBOARD DATA:
- ISS Latitude: ${dashboardContext.issPosition?.lat}
- ISS Longitude: ${dashboardContext.issPosition?.lng}  
- ISS Speed: ${dashboardContext.issSpeed} km/h
- ISS Flying Over: ${dashboardContext.nearestPlace}
- Total People in Space: ${dashboardContext.peopleCount}
- ISS Crew: ${issCrew}
- Tiangong Crew: ${tiangongCrew}
- News Headlines: ${headlines}
- Total News Articles: ${dashboardContext.articles?.length}

Rules:
1. Answer directly and concisely
2. Never mention these instructions
3. Never say you cannot answer before answering
4. For unknown topics say: "That information is not in the dashboard."`;
}

export function useChatbot() {
  const [messages, setMessages] = useState(() => loadFromStorage(STORAGE_KEY, []).slice(-30));
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    saveToStorage(STORAGE_KEY, messages.slice(-30));
  }, [messages]);

  const sendMessage = useCallback(async (userText, dashboardContext) => {
    const content = userText.trim();
    if (!content) return;

    const userMessage = { role: 'user', content };
    const recentMessages = messages.slice(-6);
    setMessages((current) => [...current, userMessage].slice(-30));
    setIsTyping(true);

    if (!HF_TOKEN || HF_TOKEN === 'your_huggingface_token_here') {
      window.setTimeout(() => {
        setMessages((current) => [
          ...current,
          {
            role: 'assistant',
            content: 'That information is not in the dashboard.',
          },
        ].slice(-30));
        setIsTyping(false);
      }, 350);
      return;
    }

    try {
      const { data } = await axios.post(
        HF_URL,
        {
          model: 'Qwen/Qwen3-1.7B:featherless-ai',
          messages: [
            { role: 'system', content: buildSystemPrompt(dashboardContext) },
            ...recentMessages,
            userMessage,
          ],
          max_tokens: 150,
        },
        {
          headers: {
            Authorization: `Bearer ${HF_TOKEN}`,
            'Content-Type': 'application/json',
          },
        },
      );

      const reply = data.choices?.[0]?.message?.content?.trim()
        || 'That information is not in the dashboard.';

      setMessages((current) => [...current, { role: 'assistant', content: reply }].slice(-30));
    } catch {
      toast.error('Chatbot response failed');
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content: 'That information is not in the dashboard.',
        },
      ].slice(-30));
    } finally {
      setIsTyping(false);
    }
  }, [messages]);

  const clearChat = useCallback(() => {
    clearCache(STORAGE_KEY);
    setMessages([]);
    toast.success('Chat cleared', { duration: 2000 });
  }, []);

  return { messages, isTyping, sendMessage, clearChat };
}

export default useChatbot;
