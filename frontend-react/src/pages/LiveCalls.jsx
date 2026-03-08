/**
 * LiveCalls — Phone Simulator IVR Demo Page
 */

import React from 'react';
import PhoneSimulator from '../components/dashboard/PhoneSimulator';

const LiveCalls = () => {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-[#111827]">Try CikguAI</h1>
                <p className="text-sm text-[#6B7280] mt-1">
                    Simulate a phone call to CikguAI — pick a language, ask a question, and hear the AI answer
                </p>
            </div>

            <div className="flex flex-col items-center lg:flex-row lg:items-start lg:justify-center gap-8">
                {/* Phone Simulator */}
                <PhoneSimulator />

                {/* How It Works */}
                <div className="max-w-sm space-y-4">
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                        <h3 className="text-sm font-semibold text-[#111827] mb-3">How It Works</h3>
                        <ol className="space-y-3 text-sm text-[#4B5563]">
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs font-bold flex items-center justify-center">1</span>
                                <span>Press the <strong>green call button</strong> to start</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">2</span>
                                <span>Select your <strong>language</strong> — English, BM, 中文, or Tamil</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center">3</span>
                                <span>Choose <strong>"Ask a Question"</strong> from the menu</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 text-orange-700 text-xs font-bold flex items-center justify-center">4</span>
                                <span>Type your question and <strong>submit</strong></span>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 text-teal-700 text-xs font-bold flex items-center justify-center">5</span>
                                <span>CikguAI answers using <strong>Gemini AI</strong> + your study materials</span>
                            </li>
                        </ol>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                        <h3 className="text-sm font-semibold text-[#111827] mb-2">Supported Subjects</h3>
                        <div className="flex flex-wrap gap-2">
                            {['Mathematics', 'Science', 'Sejarah', 'Bahasa Melayu', 'English', 'Physics', 'Chemistry', 'Biology'].map(s => (
                                <span key={s} className="bg-[#F3F4F6] text-[#374151] text-xs px-2.5 py-1 rounded-full">{s}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LiveCalls;
