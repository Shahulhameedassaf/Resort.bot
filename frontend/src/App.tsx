import { useState } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { LandingPage } from './components/LandingPage';
import { X, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  // Removed unused scroll logic

  return (
    <div className="font-sans text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      <LandingPage onOpenChat={() => setIsChatOpen(true)} />

      {/* Floating Chat Button - Custom Robot Design */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-10 right-10 z-50"
      >
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="relative group"
          aria-label="Toggle Chat"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 animate-pulse"></div>

          {/* Button Container */}
          <div className="relative w-16 h-16 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full shadow-lg border border-blue-300/50 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:shadow-blue-500/50">
            {/* Glossy Reflection */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-full pointer-events-none"></div>

            {isChatOpen ? (
              <X className="w-8 h-8 text-white relative z-10" />
            ) : (
              <Bot className="w-9 h-9 text-white relative z-10 drop-shadow-md" strokeWidth={1.5} />
            )}
          </div>

          {/* Notification Dot */}
          {!isChatOpen && (
            <span className="absolute top-0 right-0 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-sky-500 border-2 border-slate-50"></span>
            </span>
          )}
        </button>
      </motion.div>

      {/* Chat Widget Modal */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-28 right-8 w-[450px] h-[650px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-8rem)] z-50 shadow-2xl shadow-indigo-900/20 rounded-2xl overflow-hidden bg-white ring-1 ring-black/5"
          >
            <ChatInterface onClose={() => setIsChatOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
