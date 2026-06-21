import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Phone, Mail, MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi, I'm ReZi. How can I help you today?", sender: 'bot' }
  ]);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  const quickReplies = [
    'Register my company',
    'GST filing help',
    'Pricing',
    'Talk to a CA',
    'ITR filing',
    'ROC / MCA filings',
    'Payroll & TDS',
    'Virtual CFO',
    'Book a free consultation'
  ];

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { id: Date.now(), text, sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Trigger automated reply from ReZi
    setTimeout(() => {
      let botResponse = "Thanks for asking! A qualified CA will contact you shortly regarding that request.";
      const lowerText = text.toLowerCase();

      if (lowerText.includes('company')) {
        botResponse = "I can help with Company Incorporation! Pvt Ltd registration starts at ₹1,999 + govt fees. Would you like to proceed?";
      } else if (lowerText.includes('gst')) {
        botResponse = "Our GST Registration package is just ₹499. We can prepare the ARN application in 48 hours. Let us know if you want a call.";
      } else if (lowerText.includes('pricing') || lowerText.includes('fee')) {
        botResponse = "We charge fixed CA fees with zero hidden charges. GST is ₹499 and Company Setup is ₹1,999. Full details are on our Services section.";
      } else if (lowerText.includes('consultation') || lowerText.includes('ca')) {
        botResponse = "Sure! We offer a free 15-minute consultation. Please type your phone number or click the Call button below.";
      }

      const botMsg = { id: Date.now() + 1, text: botResponse, sender: 'bot' };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[360px] sm:w-[380px] h-[520px] rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="bg-[#0F9D58] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-white text-[#0F9D58] font-bold flex items-center justify-center text-lg">
                  R
                </div>
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-[#0F9D58] animate-pulse" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm tracking-wide leading-tight">ReZi · Regikart</h3>
                <p className="text-[10px] text-white/80 uppercase font-semibold tracking-wider mt-0.5 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> ONLINE · AVG. REPLY &lt; 2 MIN
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/85 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors focus:outline-none"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-primary-green text-white rounded-tr-none'
                      : 'bg-white text-primary-text border border-slate-200 shadow-sm rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            
            {/* Quick try options (only show initially or floating inside chat) */}
            {messages.length === 1 && (
              <div className="space-y-3 pt-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Try</p>
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(reply)}
                      className="px-3 py-2 rounded-full border border-primary-green/20 bg-white hover:bg-light-green-bg text-[11px] font-medium text-dark-green hover:border-primary-green transition-all shadow-sm cursor-pointer"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Text Input Footer */}
          <div className="p-3 bg-white border-t border-slate-100">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-primary-green text-xs"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-light-green-bg text-primary-green hover:bg-[#0F9D58] hover:text-white transition-colors"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </div>

          {/* Channel Tabs */}
          <div className="grid grid-cols-3 border-t border-slate-100 text-center text-[10px] font-bold bg-[#F8FAFC]">
            <a
              href="https://wa.me/917044494804"
              target="_blank"
              rel="noreferrer"
              className="py-3 hover:bg-slate-100 border-r border-slate-100 flex items-center justify-center gap-1.5 text-emerald-600"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
            <a
              href="tel:+917044494804"
              className="py-3 hover:bg-slate-100 border-r border-slate-100 flex items-center justify-center gap-1.5 text-indigo-600"
            >
              <Phone className="h-3.5 w-3.5" /> Call
            </a>
            <a
              href="mailto:hello@regikart.com"
              className="py-3 hover:bg-slate-100 flex items-center justify-center gap-1.5 text-[#0F9D58]"
            >
              <Mail className="h-3.5 w-3.5" /> Email
            </a>
          </div>

        </div>
      )}

      {/* Floating Toggle Buttons */}
      <div className="flex items-center gap-3 justify-end">
        {/* Toggle Chat Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`h-14 w-14 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer ${
            isOpen ? 'bg-[#0F9D58] hover:bg-[#0B7A44]' : 'bg-[#0F9D58] hover:bg-[#0B7A44]'
          }`}
          aria-label="Toggle chat"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        </button>
      </div>

    </div>
  );
}
