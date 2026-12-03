'use client';

import { useState, useEffect, useCallback, useRef, type FormEvent } from 'react';
import {
  Bot, MessageCircle, Mail, X, ChevronUp, Send, Loader2,
} from 'lucide-react';

interface ChatMessage {
  role: 'assistant' | 'user';
  content: string;
}

interface WebsiteSearchResult {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
}

const SEARCH_STOP_WORDS = new Set([
  'a', 'about', 'an', 'and', 'are', 'can', 'do', 'does', 'for', 'from', 'how',
  'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'or', 'our', 'please', 'tell',
  'the', 'there', 'to', 'us', 'we', 'what', 'when', 'where', 'which', 'who',
  'with', 'you', 'your',
]);

function getSearchTerms(question: string): string[] {
  return Array.from(new Set(
    (question.toLowerCase().match(/[a-z0-9]+/g) || [])
      .filter((term) => term.length > 1 && !SEARCH_STOP_WORDS.has(term)),
  )).slice(0, 3);
}

export default function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'Hi! Ask me about our courses, batches, admissions, or the Perumbakkam centre.',
    },
  ]);
  const [prompt, setPrompt] = useState('');
  const [chatError, setChatError] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const latestMessageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    latestMessageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, chatLoading]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const askWebsiteAssistant = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = prompt.trim();
    if (question.length < 3 || chatLoading) return;

    setMessages((current) => [...current, { role: 'user', content: question }]);
    setPrompt('');
    setChatError('');
    setChatLoading(true);
    try {
      let websiteContext: WebsiteSearchResult[] = [];
      try {
        const terms = getSearchTerms(question);
        if (terms.length > 0) {
          const searchResponse = await fetch(
            `/api/search?q=${encodeURIComponent(terms.join(' '))}&match=any`,
          );
          if (!searchResponse.ok) throw new Error('Website search is unavailable.');
          const searchData = await searchResponse.json() as { results?: WebsiteSearchResult[] };
          websiteContext = (searchData.results || []).slice(0, 8);
        }
      } catch {
        setChatError('Website search is temporarily unavailable; I’ll answer from the available academy information.');
      }

      const response = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'WEBSITE', prompt: question, websiteContext }),
      });
      const data = await response.json() as { answer?: string; error?: string };
      if (!response.ok) {
        setChatError(data.error || 'Unable to get an answer right now. Please try again.');
        return;
      }
      const answer = data.answer;
      if (!answer) {
        setChatError('The assistant returned an empty answer. Please try again.');
        return;
      }
      setMessages((current) => [...current, { role: 'assistant', content: answer }]);
    } catch {
      setChatError('Could not connect to the assistant. Check your connection and try again.');
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <>
      {chatOpen && (
        <section
          className="fixed bottom-36 right-4 z-[60] flex max-h-[min(32rem,calc(100vh-11rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          aria-label="Global Minds Academy AI chat"
        >
          <header className="flex items-center justify-between bg-brand-700 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <div>
                <p className="text-sm font-bold">Academy AI Assistant</p>
                <p className="text-[11px] text-white/75">Ask about our website</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="rounded-full p-1.5 hover:bg-white/15"
              aria-label="Close AI chat"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="min-h-36 flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[90%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  message.role === 'user'
                    ? 'ml-auto rounded-br-sm bg-brand-600 text-white'
                    : 'rounded-bl-sm border border-slate-200 bg-white text-slate-700'
                }`}
              >
                {message.content}
              </div>
            ))}
            {chatLoading && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin" /> Finding an answer…
              </div>
            )}
            <div ref={latestMessageRef} />
          </div>

          {chatError && (
            <p role="alert" className="border-t border-rose-100 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {chatError}
            </p>
          )}
          <form onSubmit={askWebsiteAssistant} className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
            <label htmlFor="website-ai-prompt" className="sr-only">Ask a question about the academy website</label>
            <input
              id="website-ai-prompt"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              maxLength={1500}
              minLength={3}
              required
              placeholder="Ask us anything about the academy…"
              className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
            <button
              type="submit"
              disabled={chatLoading || prompt.trim().length < 3}
              aria-label="Send question"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {chatLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </button>
          </form>
        </section>
      )}

      <div
        className="fixed right-4 bottom-20 z-50 flex flex-col items-center gap-3 sm:bottom-6"
        aria-label="Quick contact options"
      >
        <div
          className={`flex flex-col items-center gap-3 transition-all duration-300 ${
            isOpen
              ? 'translate-y-0 opacity-100 pointer-events-auto'
              : 'pointer-events-none translate-y-4 opacity-0'
          }`}
          aria-hidden={!isOpen}
        >
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setChatOpen(true);
            }}
            aria-label="Open AI website assistant"
            title="Ask the AI assistant"
            tabIndex={isOpen ? 0 : -1}
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 shadow-lg shadow-black/20 transition-transform hover:scale-110 active:scale-95"
          >
            <Bot className="h-6 w-6 text-white" />
            <span className="absolute -right-1 -top-1 rounded-full bg-amber-300 px-1.5 py-0.5 text-[10px] font-black text-slate-900">
              AI
            </span>
          </button>
          <a
            href="https://wa.me/919597437333?text=Hi%2C%20I%27m%20interested%20in%20Global%20Minds%20Academy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            title="WhatsApp"
            tabIndex={isOpen ? 0 : -1}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 shadow-lg shadow-black/20 transition-transform hover:scale-110 active:scale-95"
          >
            <MessageCircle className="h-6 w-6 text-white" />
          </a>
          <a
            href="mailto:globalminds.learn@gmail.com"
            aria-label="Email Global Minds Academy"
            title="Email"
            tabIndex={isOpen ? 0 : -1}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 shadow-lg shadow-black/20 transition-transform hover:scale-110 active:scale-95"
          >
            <Mail className="h-6 w-6 text-white" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? 'Close quick actions' : 'Open quick actions'}
          aria-expanded={isOpen}
          className={`flex h-12 w-12 items-center justify-center rounded-full shadow-xl shadow-black/25 transition-all duration-300 hover:scale-110 active:scale-95 ${
            isOpen ? 'rotate-0 bg-rose-500 hover:bg-rose-600' : 'bg-brand-600 hover:bg-brand-700'
          }`}
        >
          {isOpen
            ? <X className="h-5 w-5 text-white" />
            : <MessageCircle className="h-5 w-5 text-white" />}
        </button>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed right-4 bottom-6 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-teal-700 shadow-lg shadow-black/20 transition-all duration-300 hover:scale-110 active:scale-95 sm:bottom-20 ${
          showScrollTop
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ChevronUp className="h-5 w-5 text-white" />
      </button>

      {(isOpen || chatOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setIsOpen(false);
            setChatOpen(false);
          }}
          aria-hidden="true"
        />
      )}
    </>
  );
}
