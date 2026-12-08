import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, User, Bot, Sparkles, Phone, ArrowUpRight, CheckCheck, Minimize2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'expert' | 'client';
  text: string;
  timestamp: string;
  actionButton?: {
    label: string;
    action: () => void;
  };
}

interface ChatWithExpertProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export const ChatWithExpert: React.FC<ChatWithExpertProps> = ({ onOpenQuoteModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialMessages: ChatMessage[] = [
    {
      id: 'm-1',
      sender: 'expert',
      text: 'Hello! Welcome to TechSakha. I am on the technical desk today. Are you looking to build a new software product, deploy our Vedmarg EdTech ERP, or book a Google 360° virtual tour?',
      timestamp: 'Just now'
    }
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  const quickPrompts = [
    { label: '🚀 Custom Web / Mobile App', service: 'Website Design & Full-Stack Development' },
    { label: '🏫 Vedmarg ERP Demo', service: 'Custom Software & Enterprise ERP/CRM' },
    { label: '🌐 Google 360° Virtual Tour', service: '360° Google Virtual Tour & Media' },
    { label: '💰 Estimate Project Cost', service: 'Cost Estimation' },
    { label: '📞 Speak with an Architect', service: 'Direct Consultation' },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      scrollToBottom();
    }
  }, [isOpen, messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const messageText = textToSend || inputValue.trim();
    if (!messageText) return;

    const newClientMsg: ChatMessage = {
      id: `client-${Date.now()}`,
      sender: 'client',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newClientMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    // Context-aware intelligent instant response from TechSakha Expert
    setTimeout(() => {
      let replyText = '';
      let actionLabel = 'Request Proposal with Details';
      let targetService = 'Custom Engineering';

      const lower = messageText.toLowerCase();
      if (lower.includes('erp') || lower.includes('vedmarg') || lower.includes('school')) {
        replyText = 'Vedmarg is our flagship EdTech Cloud ERP currently powering 180+ educational institutions with automated billing, biometric attendance, and a native parent mobile app. Would you like a live 20-minute product walkthrough?';
        actionLabel = 'Book Vedmarg Demo';
        targetService = 'Custom Software & Enterprise ERP/CRM';
      } else if (lower.includes('360') || lower.includes('tour') || lower.includes('street view')) {
        replyText = 'TechSakha is an official Google Street View Trusted Agency. We capture 8K HDR panoramic spatial tours with interactive hotspots directly published to Google Maps and your website.';
        actionLabel = 'Scope a 360° Tour';
        targetService = '360° Google Virtual Tour & Media';
      } else if (lower.includes('cost') || lower.includes('price') || lower.includes('estimate') || lower.includes('budget')) {
        replyText = 'Our standard project sprints range from ₹45k / $1,200 for rapid MVPs up to ₹1.8L+ / $3,800+ for enterprise systems, with 100% source code ownership. You can also use our Interactive Cost Estimator on the page!';
        actionLabel = 'Open Project Estimator';
        targetService = 'Cost Estimation';
      } else if (lower.includes('call') || lower.includes('architect') || lower.includes('speak') || lower.includes('phone')) {
        replyText = 'You can reach our engineering hotline directly at +91 75997 00022 or we can schedule an architect to call your number. Would you like to drop your briefing?';
        actionLabel = 'Schedule Call with Architect';
        targetService = 'Direct Consultation';
      } else {
        replyText = `Thank you for sharing your requirement. Our lead solutions team can analyze this scope and provide an architectural blueprint with guaranteed sprint milestones.`;
        actionLabel = 'Proceed to Project Scoping';
        targetService = 'Custom Multi-Module Suite';
      }

      const expertReply: ChatMessage = {
        id: `expert-${Date.now()}`,
        sender: 'expert',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionButton: {
          label: actionLabel,
          action: () => {
            setIsOpen(false);
            if (targetService === 'Cost Estimation') {
              document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
            } else {
              onOpenQuoteModal(targetService);
            }
          }
        }
      };

      setIsTyping(false);
      setMessages(prev => [...prev, expertReply]);
    }, 700);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <aside aria-label="Support chat" className="fixed bottom-5 right-5 z-50">
      {/* Floating Trigger Button (when closed) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white rounded-full shadow-xl shadow-blue-600/30 hover:shadow-blue-600/40 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400"
          aria-label="Open Chat with Technical Expert"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-blue-600 animate-pulse" />
          </div>

          <div className="flex flex-col text-left">
            <span className="text-xs font-bold leading-tight tracking-wide">
              Chat with Expert
            </span>
            <span className="text-[10px] text-blue-200 leading-none">
              Tech Leads Online
            </span>
          </div>

          {unreadCount > 0 && (
            <span className="w-5 h-5 bg-white text-blue-700 font-bold text-[10px] rounded-full flex items-center justify-center font-mono ml-0.5">
              {unreadCount}
            </span>
          )}
        </button>
      )}

      {/* Conversational UI Overlay Window */}
      {isOpen && (
        <div 
          className="w-[92vw] sm:w-[380px] h-[520px] max-h-[85vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in transition-colors"
          role="dialog"
          aria-label="Expert Consultation Chat"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white flex items-center justify-between shrink-0 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-blue-800/80 border border-blue-400/40 flex items-center justify-center font-semibold text-xs font-mono">
                  TS
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-blue-700" />
              </div>
              <div>
                <div className="text-xs font-bold leading-tight">
                  TechSakha Solutions Desk
                </div>
                <div className="text-[11px] text-blue-100 flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />
                  <span>Senior Architects Active</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-blue-200 hover:text-white rounded-lg hover:bg-blue-600/50 transition-colors"
                aria-label="Minimize chat window"
                title="Minimize"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-blue-200 hover:text-white rounded-lg hover:bg-blue-600/50 transition-colors"
                aria-label="Close chat window"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Notice */}
          <div className="bg-blue-50 dark:bg-slate-950 px-3.5 py-1.5 border-b border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 flex items-center justify-between shrink-0">
            <span>Direct technical scoping assistance</span>
            <a href="tel:+917599700022" className="text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1 hover:underline">
              <Phone className="w-3 h-3" />
              <span>Call Helpline</span>
            </a>
          </div>

          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50 dark:bg-slate-950/60 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'client' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    msg.sender === 'client'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Contextual Action Button */}
                  {msg.actionButton && (
                    <button
                      onClick={msg.actionButton.action}
                      className="mt-2.5 w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold transition-colors shadow-sm"
                    >
                      <span>{msg.actionButton.label}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1 px-1">
                  <span>{msg.timestamp}</span>
                  {msg.sender === 'client' && <CheckCheck className="w-3 h-3 text-blue-500" />}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 p-3 rounded-2xl rounded-tl-none bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-20 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:0.4s]" />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="p-2 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 shrink-0">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px]">
              {quickPrompts.map((q) => (
                <button
                  key={q.label}
                  onClick={() => handleSendMessage(q.label)}
                  className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700 whitespace-nowrap transition-colors shrink-0"
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shrink-0">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about pricing, tech stack, or ERP..."
                className="flex-1 px-3 py-2 text-xs bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim()}
                className="p-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-40 text-white rounded-xl transition-colors cursor-pointer shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
