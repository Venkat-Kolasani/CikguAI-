/**
 * App Entry Point
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import LiveCalls from './pages/LiveCalls';
import Analytics from './pages/Analytics';
import CallHistory from './pages/CallHistory';
import ContentLibrary from './pages/ContentLibrary';
import AskCikguAI from './pages/AskCikguAI';

import { AuthProvider } from './context/AuthContext';
import { WebSocketProvider } from './context/WebSocketContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <WebSocketProvider>
          <DashboardLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/chat" element={<AskCikguAI />} />
              <Route path="/calls" element={<LiveCalls />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/history" element={<CallHistory />} />
              <Route path="/content" element={<ContentLibrary />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </DashboardLayout>
        </WebSocketProvider>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
