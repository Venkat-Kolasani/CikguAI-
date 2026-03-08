/**
 * PhoneSimulator — Browser-based IVR demo that simulates CikguAI phone call flow
 * Uses /api/chat endpoint for real AI responses
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
    Phone, PhoneOff, Mic, MicOff, Volume2, VolumeX,
    Delete, Signal, Battery, GraduationCap,
    RotateCcw, Grid3x3, Square
} from 'lucide-react';

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

const LANGUAGES = [
    { key: '1', code: 'en-MY', name: 'English', color: '#15803D', sample: 'What is photosynthesis?' },
    { key: '2', code: 'ms-MY', name: 'Bahasa Melayu', color: '#2563EB', sample: 'Apakah proses fotosintesis?' },
    { key: '3', code: 'zh-CN', name: '中文', color: '#DC2626', sample: '什么是光合作用？' },
    { key: '4', code: 'ta-MY', name: 'தமிழ்', color: '#D97706', sample: 'ஒளிச்சேர்க்கை என்றால் என்ன?' },
];

async function askCikguAI(question, language) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
        const res = await fetch(`${BACKEND}/api/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: question, language }),
            signal: controller.signal,
        });
        clearTimeout(timeout);
        if (!res.ok) throw new Error('API error');
        const data = await res.json();
        return data.answer;
    } catch (e) {
        clearTimeout(timeout);
        throw e;
    }
}

const PhoneSimulator = () => {
    const [callStage, setCallStage] = useState('idle');
    const [dialedNumber, setDialedNumber] = useState('');
    const [selectedLanguage, setSelectedLanguage] = useState('en-MY');
    const [userQuestion, setUserQuestion] = useState('');
    const [lastAnswer, setLastAnswer] = useState('');
    const [callDuration, setCallDuration] = useState(0);
    const [error, setError] = useState('');
    const [isMuted, setIsMuted] = useState(false);
    const [isSpeaker, setIsSpeaker] = useState(true);
    const [showKeypad, setShowKeypad] = useState(false);
    const [currentTime, setCurrentTime] = useState('');
    const [toastMsg, setToastMsg] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);

    const timerRef = useRef(null);
    const synthRef = useRef(null);
    const answerBoxRef = useRef(null);

    // Clock
    useEffect(() => {
        const tick = () => setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        tick();
        const id = setInterval(tick, 30000);
        return () => clearInterval(id);
    }, []);

    // Call duration timer
    useEffect(() => {
        if (['language_select', 'menu', 'recording', 'processing', 'speaking'].includes(callStage)) {
            timerRef.current = setInterval(() => setCallDuration(d => d + 1), 1000);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [callStage]);

    // Auto-scroll answer box
    useEffect(() => {
        if (answerBoxRef.current) answerBoxRef.current.scrollTop = answerBoxRef.current.scrollHeight;
    }, [lastAnswer]);

    const showToast = useCallback((msg) => {
        setToastMsg(msg);
        setTimeout(() => setToastMsg(''), 2000);
    }, []);

    const stopSpeaking = useCallback(() => {
        window.speechSynthesis?.cancel();
        setIsSpeaking(false);
    }, []);

    const speakText = useCallback((text) => {
        if (!window.speechSynthesis || isMuted) return;
        stopSpeaking();
        const u = new SpeechSynthesisUtterance(text);
        const langMap = { 'en-MY': 'en-US', 'ms-MY': 'ms-MY', 'zh-CN': 'zh-CN', 'ta-MY': 'ta-IN' };
        u.lang = langMap[selectedLanguage] || 'en-US';
        u.rate = 0.95;
        u.onstart = () => setIsSpeaking(true);
        u.onend = () => setIsSpeaking(false);
        u.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(u);
    }, [selectedLanguage, isMuted, stopSpeaking]);

    const formatDuration = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

    const resetCall = useCallback(() => {
        stopSpeaking();
        setCallStage('idle');
        setDialedNumber('');
        setSelectedLanguage('en-MY');
        setUserQuestion('');
        setLastAnswer('');
        setCallDuration(0);
        setError('');
        setShowKeypad(false);
        setIsMuted(false);
        setIsSpeaker(true);
    }, [stopSpeaking]);

    // ───── Actions ─────
    const startCall = () => {
        setCallStage('connecting');
        setCallDuration(0);
        setTimeout(() => setCallStage('language_select'), 1500);
    };

    const selectLanguage = (lang) => {
        setSelectedLanguage(lang.code);
        const sample = lang.sample;
        setUserQuestion(sample);
        setCallStage('menu');
    };

    const goToRecording = () => {
        const lang = LANGUAGES.find(l => l.code === selectedLanguage);
        if (lang && !userQuestion) setUserQuestion(lang.sample);
        setCallStage('recording');
    };

    const submitQuestion = async () => {
        if (!userQuestion.trim()) return;
        setCallStage('processing');
        setError('');
        try {
            const answer = await askCikguAI(userQuestion, selectedLanguage);
            setLastAnswer(answer);
            setCallStage('speaking');
            if (isSpeaker) speakText(answer);
        } catch (e) {
            setError('Error connecting to CikguAI. Try again.');
            setCallStage('menu');
        }
    };

    const endCall = () => {
        stopSpeaking();
        setCallStage('ended');
        setTimeout(resetCall, 3000);
    };

    const handleKeyPress = (key) => {
        if (callStage === 'idle') {
            setDialedNumber(d => d + key);
            return;
        }
        if (callStage === 'language_select') {
            const lang = LANGUAGES.find(l => l.key === key);
            if (lang) selectLanguage(lang);
            else showToast('Press 1-4 to select language');
            return;
        }
        if (['menu', 'speaking'].includes(callStage)) {
            if (key === '1') goToRecording();
            else if (key === '3') lastAnswer ? setCallStage('speaking') : showToast('No previous answer');
            else if (key === '4') showToast('Summary — coming soon');
            else if (key === '9') endCall();
            else showToast(`Key ${key} not available in demo`);
        }
    };

    // ───── Sub-components ─────
    const Keypad = ({ compact }) => (
        <div className={`grid grid-cols-3 ${compact ? 'gap-1.5' : 'gap-2'} ${compact ? 'px-2' : 'px-6'}`}>
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(k => (
                <button
                    key={k}
                    onClick={() => handleKeyPress(k)}
                    className={`${compact ? 'w-10 h-10 text-sm' : 'w-14 h-14 text-lg'} rounded-full bg-white/10 hover:bg-white/20 text-white font-medium flex items-center justify-center transition-all active:scale-90 mx-auto`}
                >
                    {k}
                </button>
            ))}
        </div>
    );

    const StatusBar = () => (
        <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[10px] text-slate-400">
            <span className="font-medium">{currentTime}</span>
            <div className="flex items-center gap-1.5">
                <Signal size={10} />
                <span className="font-medium text-[9px]">5G</span>
                <Battery size={10} />
            </div>
        </div>
    );

    const DemoBadge = () => (
        <div className="absolute top-2 right-4 bg-yellow-500/20 text-yellow-400 text-[9px] px-2 py-0.5 rounded-full font-semibold z-10">
            DEMO
        </div>
    );

    // ───── Stage Renderers ─────

    const renderIdle = () => (
        <div className="flex flex-col items-center flex-1 pt-4">
            <div className="text-slate-400 text-xs mb-1">Enter number</div>
            <div className="text-white text-2xl font-light tracking-widest h-10 flex items-center mb-3">
                {dialedNumber || <span className="text-slate-600">CikguAI</span>}
            </div>
            {dialedNumber && (
                <button onClick={() => setDialedNumber(d => d.slice(0, -1))} className="text-slate-500 mb-2">
                    <Delete size={18} />
                </button>
            )}
            <Keypad />
            <div className="mt-4 mb-3">
                <button
                    onClick={startCall}
                    className="w-16 h-16 rounded-full bg-[#15803D] hover:bg-[#16A34A] flex items-center justify-center transition-all active:scale-90 shadow-lg shadow-green-900/40"
                >
                    <Phone size={26} className="text-white" />
                </button>
            </div>
        </div>
    );

    const renderConnecting = () => (
        <div className="flex flex-col items-center justify-center flex-1 gap-4">
            <div className="w-20 h-20 rounded-full bg-[#1E293B] flex items-center justify-center">
                <GraduationCap size={40} className="text-slate-300" />
            </div>
            <h3 className="text-white text-lg font-medium">CikguAI</h3>
            <p className="text-slate-400 text-sm">Calling...</p>
            <div className="flex gap-1.5 mt-2">
                {[0, 1, 2].map(i => (
                    <div key={i} className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse"
                        style={{ animationDelay: `${i * 300}ms` }} />
                ))}
            </div>
            <button onClick={resetCall} className="mt-8 w-14 h-14 rounded-full bg-[#B91C1C] hover:bg-[#DC2626] flex items-center justify-center transition-all">
                <PhoneOff size={22} className="text-white" />
            </button>
        </div>
    );

    const renderLanguageSelect = () => (
        <div className="flex flex-col flex-1 px-4 pt-4">
            <div className="text-center mb-1">
                <GraduationCap size={28} className="text-slate-300 mx-auto mb-2" />
                <p className="text-white text-sm font-medium">Welcome to CikguAI</p>
                <p className="text-slate-400 text-xs mt-1">Select your language:</p>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4 px-1">
                {LANGUAGES.map(lang => (
                    <button
                        key={lang.key}
                        onClick={() => selectLanguage(lang)}
                        className="bg-[#1E293B] hover:bg-[#334155] rounded-xl p-3 text-left transition-all active:scale-95"
                        style={{ borderLeft: `3px solid ${lang.color}` }}
                    >
                        <span className="text-slate-500 text-[10px] font-mono">Press {lang.key}</span>
                        <p className="text-white text-sm font-medium mt-0.5">{lang.name}</p>
                    </button>
                ))}
            </div>
            <div className="text-center mt-4">
                <p className="text-[10px] text-slate-500">or press 1-4 on keypad</p>
            </div>
            <div className="mt-3 flex-1 flex flex-col justify-end pb-4">
                <CallControls />
            </div>
        </div>
    );

    const renderMenu = () => (
        <div className="flex flex-col flex-1 px-4 pt-3">
            <div className="text-center mb-3">
                <p className="text-slate-400 text-xs">{formatDuration(callDuration)}</p>
                <p className="text-white text-sm font-medium mt-1">CikguAI Menu</p>
            </div>
            {error && (
                <div className="bg-red-500/20 border border-red-500/30 text-red-300 text-xs px-3 py-2 rounded-lg mb-2">{error}</div>
            )}
            <div className="space-y-2">
                {[
                    { key: '1', label: 'Ask a Question', emoji: '🎤', action: goToRecording },
                    { key: '3', label: 'Repeat Last Answer', emoji: '🔁', action: () => lastAnswer ? (setCallStage('speaking'), isSpeaker && speakText(lastAnswer)) : showToast('No previous answer') },
                    { key: '4', label: 'Learning Summary', emoji: '📊', action: () => showToast('Summary — coming soon') },
                    { key: '9', label: 'End Call', emoji: '👋', action: endCall },
                ].map(item => (
                    <button
                        key={item.key}
                        onClick={item.action}
                        className="w-full flex items-center gap-3 bg-[#1E293B] hover:bg-[#334155] rounded-xl px-4 py-3 transition-all active:scale-[0.98]"
                    >
                        <span className="text-lg">{item.emoji}</span>
                        <span className="text-white text-sm">{item.label}</span>
                        <span className="ml-auto text-slate-500 text-xs font-mono">[{item.key}]</span>
                    </button>
                ))}
            </div>
            <div className="mt-auto pb-3 pt-3">
                <CallControls />
            </div>
        </div>
    );

    const renderRecording = () => (
        <div className="flex flex-col items-center flex-1 px-4 pt-4">
            <p className="text-slate-400 text-xs mb-3">{formatDuration(callDuration)}</p>
            <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center mb-3 animate-pulse">
                <Mic size={36} className="text-red-400" />
            </div>
            <p className="text-white text-sm font-medium mb-1">Listening...</p>
            <p className="text-slate-500 text-[10px] mb-3">Type your question below</p>
            <textarea
                value={userQuestion}
                onChange={e => setUserQuestion(e.target.value)}
                placeholder="Type your question..."
                className="w-full bg-[#1E293B] text-slate-200 text-sm rounded-xl px-3 py-2.5 border border-slate-700 focus:border-slate-500 focus:outline-none resize-none placeholder:text-slate-600"
                rows={3}
            />
            <button
                onClick={submitQuestion}
                disabled={!userQuestion.trim()}
                className="mt-3 w-full bg-[#15803D] hover:bg-[#16A34A] disabled:bg-slate-700 disabled:text-slate-500 text-white text-sm font-medium py-2.5 rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
                <Square size={14} />
                Stop Recording & Submit
            </button>
            <button onClick={() => setCallStage('menu')} className="mt-2 text-slate-500 text-xs hover:text-slate-300">
                ← Back to menu
            </button>
            <div className="mt-auto pb-3 pt-2">
                <CallControls />
            </div>
        </div>
    );

    const renderProcessing = () => (
        <div className="flex flex-col items-center justify-center flex-1 gap-3">
            <p className="text-slate-400 text-xs">{formatDuration(callDuration)}</p>
            <div className="w-16 h-16 rounded-full bg-[#1E293B] flex items-center justify-center">
                <GraduationCap size={32} className="text-slate-300" />
            </div>
            <p className="text-white text-sm font-medium">CikguAI is thinking</p>
            <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                    <div key={i} className="w-2 h-2 rounded-full bg-blue-400" style={{
                        animation: 'pulse 1.2s ease-in-out infinite',
                        animationDelay: `${i * 0.3}s`,
                    }} />
                ))}
            </div>
            <p className="text-slate-600 text-[10px] mt-2 px-6 text-center">
                "{userQuestion.length > 60 ? userQuestion.slice(0, 60) + '…' : userQuestion}"
            </p>
            <button onClick={endCall} className="mt-8 w-14 h-14 rounded-full bg-[#B91C1C] hover:bg-[#DC2626] flex items-center justify-center transition-all">
                <PhoneOff size={22} className="text-white" />
            </button>
        </div>
    );

    const renderSpeaking = () => (
        <div className="flex flex-col flex-1 px-4 pt-3">
            <div className="text-center mb-2">
                <p className="text-slate-400 text-xs">{formatDuration(callDuration)}</p>
                <div className="flex items-center justify-center gap-2 mt-1">
                    <GraduationCap size={16} className="text-green-400" />
                    <span className="text-white text-sm font-medium">CikguAI</span>
                    {isSpeaking && (
                        <div className="flex gap-0.5 items-end h-3">
                            {[0, 1, 2, 3].map(i => (
                                <div key={i} className="w-1 bg-green-400 rounded-full" style={{
                                    animation: 'soundbar 0.8s ease-in-out infinite',
                                    animationDelay: `${i * 0.15}s`,
                                    height: '100%',
                                }} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <div ref={answerBoxRef} className="bg-[#1E293B] rounded-xl p-3 text-sm text-slate-200 leading-relaxed max-h-[200px] overflow-y-auto flex-1 border border-slate-700/50">
                {lastAnswer}
            </div>
            <div className="flex gap-2 mt-3">
                <button
                    onClick={() => { stopSpeaking(); goToRecording(); }}
                    className="flex-1 bg-[#1E293B] hover:bg-[#334155] text-white text-xs font-medium py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                    <RotateCcw size={13} /> Ask Another
                </button>
                {isSpeaking ? (
                    <button onClick={stopSpeaking}
                        className="flex-1 bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 text-xs font-medium py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5">
                        <VolumeX size={13} /> Stop Voice
                    </button>
                ) : (
                    <button onClick={() => speakText(lastAnswer)}
                        className="flex-1 bg-[#1E293B] hover:bg-[#334155] text-white text-xs font-medium py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5">
                        <Volume2 size={13} /> Replay
                    </button>
                )}
            </div>
            <div className="mt-auto pb-3 pt-3">
                <CallControls />
            </div>
        </div>
    );

    const renderEnded = () => (
        <div className="flex flex-col items-center justify-center flex-1 gap-3">
            <div className="w-16 h-16 rounded-full bg-[#1E293B] flex items-center justify-center">
                <GraduationCap size={32} className="text-slate-400" />
            </div>
            <h3 className="text-white text-lg font-medium">Call Ended</h3>
            <p className="text-slate-400 text-sm">Terima kasih! Thank you!</p>
            <p className="text-white font-mono text-lg">{formatDuration(callDuration)}</p>
            <p className="text-slate-600 text-[10px] mt-2">Returning to home...</p>
        </div>
    );

    const CallControls = () => (
        <div className="flex items-center justify-center gap-5">
            <button onClick={() => setIsMuted(m => !m)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isMuted ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-slate-300 hover:bg-white/20'}`}>
                {isMuted ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
            <button onClick={() => setShowKeypad(k => !k)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${showKeypad ? 'bg-blue-500/20 text-blue-400' : 'bg-white/10 text-slate-300 hover:bg-white/20'}`}>
                <Grid3x3 size={16} />
            </button>
            <button onClick={() => { setIsSpeaker(s => !s); if (isSpeaking) stopSpeaking(); }}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isSpeaker ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-slate-300 hover:bg-white/20'}`}>
                {isSpeaker ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
            <button onClick={endCall}
                className="w-12 h-12 rounded-full bg-[#B91C1C] hover:bg-[#DC2626] flex items-center justify-center transition-all active:scale-90 shadow-lg shadow-red-900/40">
                <PhoneOff size={18} className="text-white" />
            </button>
        </div>
    );

    // ───── Main Render ─────
    const stageRenderers = {
        idle: renderIdle,
        connecting: renderConnecting,
        language_select: renderLanguageSelect,
        menu: renderMenu,
        recording: renderRecording,
        processing: renderProcessing,
        speaking: renderSpeaking,
        ended: renderEnded,
    };

    return (
        <div className="flex flex-col items-center">
            {/* Phone Shell */}
            <div className="relative w-[320px] h-[600px] bg-[#0F172A] rounded-[40px] border-4 border-[#1E293B] overflow-hidden flex flex-col shadow-2xl shadow-black/60">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-2xl z-20" />

                <DemoBadge />
                <StatusBar />

                {/* Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    {stageRenderers[callStage]?.()}
                </div>

                {/* Collapsible Keypad Overlay */}
                {showKeypad && callStage !== 'idle' && callStage !== 'ended' && (
                    <div className="absolute bottom-0 left-0 right-0 bg-[#0F172A]/95 backdrop-blur-sm border-t border-slate-700 px-2 py-3 z-10">
                        <div className="flex justify-between items-center px-4 mb-2">
                            <span className="text-slate-400 text-[10px]">IVR Keypad</span>
                            <button onClick={() => setShowKeypad(false)} className="text-slate-500 text-xs">Close</button>
                        </div>
                        <Keypad compact />
                    </div>
                )}

                {/* Home indicator */}
                <div className="flex justify-center pb-2 pt-1">
                    <div className="w-28 h-1 bg-slate-600 rounded-full" />
                </div>
            </div>

            {/* Toast */}
            {toastMsg && (
                <div className="mt-3 bg-[#1E293B] text-slate-300 text-xs px-4 py-2 rounded-lg border border-slate-700 animate-pulse">
                    {toastMsg}
                </div>
            )}

            {/* CSS for soundbar animation */}
            <style>{`
        @keyframes soundbar {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1); }
        }
      `}</style>
        </div>
    );
};

export default PhoneSimulator;
