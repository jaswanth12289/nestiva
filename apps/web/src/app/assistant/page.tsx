'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Send, Bot, User, ShieldCheck, Star, MapPin, ArrowRight } from 'lucide-react';
import { MOCK_PROPERTIES } from '@nestiva/shared';

interface RecommendationCard {
  id: string;
  title: string;
  type: string;
  price: number;
  locality: string;
  rating: number;
  matchScore: number;
  image: string;
  distance: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  cards?: RecommendationCard[];
  timestamp: string;
}

export default function AssistantPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: "Namaste! I am your Nestiva Relocation Guide. I have your target city set as Hyderabad and office at HITEC City (₹20,000 budget target). How can I assist your move today?",
      timestamp: 'Just now',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `Based on your Software Employee persona and ₹20,000 monthly budget, I recommend these 3 verified stays near HITEC City with Metro access:`,
        cards: MOCK_PROPERTIES.map((p) => ({
          id: p.id,
          title: p.title,
          type: p.type,
          price: p.price,
          locality: p.locality,
          rating: p.rating,
          matchScore: p.matchScore,
          image: p.image,
          distance: p.distance,
        })),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 h-[calc(100vh-160px)] flex flex-col justify-between font-sans">
      {/* Header */}
      <div className="border-b border-border pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-full bg-accent/10 text-accent">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Nestiva Gemini AI Relocation Guide</h1>
            <p className="text-xs text-muted">Powered by Gemini 2.0 • Context-aware assistant</p>
          </div>
        </div>
        <span className="px-3 py-1 text-xs font-bold bg-emerald-500/10 text-emerald-600 rounded-full flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" /> Persona Context Active
        </span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-grow overflow-y-auto py-6 space-y-4 pr-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className="max-w-[85%] space-y-3">
              <div
                className={`p-4 rounded-3xl text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-foreground text-background font-medium rounded-tr-sm'
                    : 'luxury-card rounded-tl-sm'
                }`}
              >
                <p>{msg.text}</p>
                <span className="text-[10px] text-muted opacity-70 block mt-1 text-right">
                  {msg.timestamp}
                </span>
              </div>

              {/* Embedded AI Property Recommendation Cards */}
              {msg.cards && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {msg.cards.map((card) => (
                    <div key={card.id} className="luxury-card p-3 space-y-2 text-xs">
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-secondary">
                        <Image src={card.image} alt={card.title} fill className="object-cover" />
                        <span className="absolute top-2 left-2 px-2 py-0.5 text-[9px] font-bold bg-emerald-500 text-white rounded-full">
                          {card.matchScore}% Match
                        </span>
                      </div>
                      <div className="font-bold text-foreground line-clamp-1">{card.title}</div>
                      <div className="text-muted text-[11px]">{card.locality} • ₹{card.price.toLocaleString('en-IN')}/mo</div>
                      <Link
                        href={`/properties/${card.id}`}
                        className="w-full py-1.5 rounded-full bg-surface-secondary hover:bg-accent hover:text-white transition-all text-[11px] font-semibold text-center block mt-2"
                      >
                        Reserve Stay
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-full bg-surface-secondary text-foreground flex items-center justify-center shrink-0 border border-border">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-muted text-xs font-medium pl-11">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-accent" />
            <span>Gemini AI Guide is computing personalized recommendations...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="pt-4 border-t border-border">
        <div className="glass-panel p-2 pl-5 rounded-full flex items-center gap-3 shadow-lg">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about PGs, commute times, budget, or roommate match..."
            className="w-full bg-transparent border-none outline-none text-foreground text-sm placeholder:text-muted"
          />
          <button
            type="submit"
            className="p-3 rounded-full bg-accent text-white hover:bg-accent-hover transition-all shadow-sm shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
