/**
 * Ask CikguAI — Web Chat Interface
 * AI tutor for SPM & KSSM — supports English, BM, Mandarin, Tamil
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Volume2, VolumeX, Bot, User, Sparkles } from 'lucide-react';

const LANGUAGES = [
    { code: 'en', label: 'English', recognition: 'en-MY' },
    { code: 'ms', label: 'Bahasa Melayu', recognition: 'ms-MY' },
    { code: 'zh', label: '中文', recognition: 'zh-CN' },
    { code: 'ta', label: 'தமிழ்', recognition: 'ta-IN' },
];

const AskCikguAI = () => {
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: 'Selamat datang! I\'m CikguAI, your AI tutor for SPM & KSSM. Ask me anything in English, Bahasa Melayu, Mandarin, or Tamil. 📚',
        },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [language, setLanguage] = useState('en');
    const [isListening, setIsListening] = useState(false);
    const [speakEnabled, setSpeakEnabled] = useState(false);
    const chatEndRef = useRef(null);
    const recognitionRef = useRef(null);

    // Auto-scroll to latest message
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    // Initialize Speech Recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setInput(transcript);
                setIsListening(false);
            };

            recognition.onerror = () => setIsListening(false);
            recognition.onend = () => setIsListening(false);

            recognitionRef.current = recognition;
        }
    }, []);

    const toggleListening = () => {
        if (!recognitionRef.current) return;
        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            const lang = LANGUAGES.find((l) => l.code === language);
            recognitionRef.current.lang = lang?.recognition || 'en-MY';
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    const speakText = (text) => {
        if (!speakEnabled) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        const lang = LANGUAGES.find((l) => l.code === language);
        utterance.lang = lang?.recognition || 'en-MY';
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    };

    const handleSend = async () => {
        const trimmed = input.trim();
        if (!trimmed || loading) return;

        const userMsg = { role: 'user', content: trimmed };
        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
            const res = await fetch(`${backendUrl}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: trimmed, language }),
            });

            const data = await res.json();

            if (data.answer) {
                const aiMsg = { role: 'assistant', content: data.answer, source: data.source };
                setMessages((prev) => [...prev, aiMsg]);
                speakText(data.answer);
            } else {
                setMessages((prev) => [
                    ...prev,
                    { role: 'assistant', content: 'Maaf, I could not generate a response. Please try again.' },
                ]);
            }
        } catch {
            setMessages((prev) => [
                ...prev,
                { role: 'assistant', content: 'Connection error. Please check your internet and try again.' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="h-[calc(100vh-80px)] flex flex-col">
            {/* Header */}
            <div className="bg-white border-b border-[#E5E7EB] px-6 py-4 flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <Sparkles size={20} className="text-[#1E293B]" />
                        <h1 className="text-xl font-semibold text-[#111827]">Ask CikguAI</h1>
                    </div>
                    <p className="text-sm text-[#6B7280] mt-0.5">
                        Your AI tutor for SPM & KSSM — ask in English, BM, Mandarin, or Tamil
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    {/* Language Selector */}
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="text-sm border border-[#E5E7EB] rounded-lg px-3 py-2 bg-white text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#1E293B]"
                    >
                        {LANGUAGES.map((l) => (
                            <option key={l.code} value={l.code}>
                                {l.label}
                            </option>
                        ))}
                    </select>
                    {/* Speak Toggle */}
                    <button
                        onClick={() => {
                            setSpeakEnabled(!speakEnabled);
                            if (speakEnabled) window.speechSynthesis.cancel();
                        }}
                        className={`p-2 rounded-lg border transition-colors ${speakEnabled
                                ? 'bg-[#1E293B] text-white border-[#1E293B]'
                                : 'bg-white text-[#6B7280] border-[#E5E7EB] hover:bg-[#F0F2F5]'
                            }`}
                        title={speakEnabled ? 'Disable voice output' : 'Enable voice output'}
                    >
                        {speakEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                    </button>
                </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-[#F6F7F9]">
                {messages.map((msg, i) => (
                    <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'assistant' && (
                            <div className="w-8 h-8 bg-[#1E293B] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                <Bot size={16} className="text-white" />
                            </div>
                        )}
                        <div
                            className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                    ? 'bg-[#1E293B] text-white rounded-br-md'
                                    : 'bg-white text-[#111827] border border-[#E5E7EB] rounded-bl-md shadow-sm'
                                }`}
                        >
                            {msg.content}
                            {msg.source && (
                                <span className="block text-[10px] text-[#9CA3AF] mt-1.5">
                                    Powered by {msg.source === 'gemini' ? 'Gemini AI' : 'OpenAI'}
                                </span>
                            )}
                        </div>
                        {msg.role === 'user' && (
                            <div className="w-8 h-8 bg-[#6B7280] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                <User size={16} className="text-white" />
                            </div>
                        )}
                    </div>
                ))}

                {/* Typing Indicator */}
                {loading && (
                    <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 bg-[#1E293B] rounded-lg flex items-center justify-center flex-shrink-0">
                            <Bot size={16} className="text-white" />
                        </div>
                        <div className="bg-white border border-[#E5E7EB] rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                            <div className="flex gap-1.5">
                                <span className="w-2 h-2 bg-[#9CA3AF] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                <span className="w-2 h-2 bg-[#9CA3AF] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                <span className="w-2 h-2 bg-[#9CA3AF] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="bg-white border-t border-[#E5E7EB] px-6 py-4">
                <div className="flex items-center gap-3">
                    {/* Mic Button */}
                    <button
                        onClick={toggleListening}
                        disabled={!recognitionRef.current}
                        className={`p-3 rounded-xl transition-all ${isListening
                                ? 'bg-red-500 text-white shadow-lg shadow-red-200 animate-pulse'
                                : 'bg-[#F0F2F5] text-[#6B7280] hover:bg-[#E5E7EB]'
                            } ${!recognitionRef.current ? 'opacity-40 cursor-not-allowed' : ''}`}
                        title={isListening ? 'Stop listening' : 'Start voice input'}
                    >
                        {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                    </button>

                    {/* Text Input */}
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={
                            isListening
                                ? 'Listening...'
                                : language === 'ms'
                                    ? 'Taip soalan anda di sini...'
                                    : language === 'zh'
                                        ? '在这里输入您的问题...'
                                        : language === 'ta'
                                            ? 'உங்கள் கேள்வியை இங்கே தட்டச்சு செய்யுங்கள்...'
                                            : 'Type your question here...'
                        }
                        className="flex-1 px-4 py-3 border border-[#E5E7EB] rounded-xl text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1E293B] focus:border-transparent"
                        disabled={loading}
                    />

                    {/* Send Button */}
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || loading}
                        className={`p-3 rounded-xl transition-all ${input.trim() && !loading
                                ? 'bg-[#1E293B] text-white hover:bg-[#334155] shadow-lg shadow-slate-200'
                                : 'bg-[#F0F2F5] text-[#9CA3AF] cursor-not-allowed'
                            }`}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AskCikguAI;
