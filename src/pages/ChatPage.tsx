import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Send, Bot, ArrowLeft, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { chatApi } from '@/api/chat.api';
import { useWebSocketChat } from '@/hooks/useWebSocketChat';
import { sanitizeInput } from '@/utils/security';
import type { ChatMessage } from '@/types';

export default function ChatPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const doctorId = searchParams.get('doctor');
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: sessions, isLoading: sessionsLoading } = useQuery({
    queryKey: ['chat-sessions'],
    queryFn: () => chatApi.getSessions().then((res) => res.data.data!),
  });

  const { data: messages } = useQuery({
    queryKey: ['chat-messages', activeSession],
    queryFn: () => chatApi.getMessages(activeSession!).then((res) => res.data.data!),
    enabled: !!activeSession,
  });

  const { messages: wsMessages, isConnected, sendMessage: sendWsMessage, setMessageList } = useWebSocketChat(activeSession);

  useEffect(() => {
    if (messages) {
      setMessageList(messages);
    }
  }, [messages, setMessageList]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [wsMessages]);

  // Auto-start session if doctorId is provided
  useEffect(() => {
    if (doctorId && sessions) {
      const existing = sessions.find((s) => s.doctorId === doctorId);
      if (existing) {
        setActiveSession(existing.id);
      } else {
        chatApi.startSession({ doctorId }).then((res) => {
          setActiveSession(res.data.data!.id);
          queryClient.invalidateQueries({ queryKey: ['chat-sessions'] });
        });
      }
    }
  }, [doctorId, sessions, queryClient]);

  const handleSend = () => {
    const sanitized = sanitizeInput(messageInput);
    if (!sanitized.trim() || !activeSession) return;
    sendWsMessage(sanitized);
    setMessageInput('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const activeSessionData = sessions?.find((s) => s.id === activeSession);

  if (sessionsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 pb-0 flex">
      {/* Sidebar - Sessions List */}
      <div className={`${activeSession ? 'hidden md:flex' : 'flex'} w-full md:w-80 flex-col border-r border-slate-800 bg-slate-900/50`}>
        <div className="p-4 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-white">Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {sessions && sessions.length > 0 ? (
            sessions.map((session) => (
              <button
                key={session.id}
                onClick={() => setActiveSession(session.id)}
                className={`w-full flex items-center gap-3 p-4 hover:bg-slate-800/50 transition-colors text-left ${
                  activeSession === session.id ? 'bg-slate-800/50 border-l-2 border-emerald-500' : ''
                }`}
              >
                <Avatar fallback="D" size="md" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">
                    Dr. {session.doctor?.name || 'Unknown'}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {session.status === 'AI_HANDLING' ? 'AI is responding...' : 'Tap to chat'}
                  </p>
                </div>
                {session.status === 'AI_HANDLING' && (
                  <span className="w-2 h-2 bg-amber-500 rounded-full shrink-0" />
                )}
              </button>
            ))
          ) : (
            <div className="p-8 text-center">
              <Bot className="mx-auto text-slate-600 mb-2" size={32} />
              <p className="text-slate-500 text-sm">No conversations yet</p>
              <Button
                variant="secondary"
                size="sm"
                className="mt-4"
                onClick={() => navigate('/search')}
              >
                Find a Doctor
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      {activeSession ? (
        <div className="flex-1 flex flex-col bg-slate-950">
          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b border-slate-800">
            <button
              onClick={() => setActiveSession(null)}
              className="md:hidden p-2 hover:bg-slate-800 rounded-lg text-slate-400"
            >
              <ArrowLeft size={20} />
            </button>
            <Avatar fallback="D" size="sm" />
            <div className="flex-1">
              <p className="font-medium text-white">
                Dr. {activeSessionData?.doctor?.name || 'Unknown'}
              </p>
              <p className="text-xs text-slate-500">
                {isConnected ? 'Connected' : 'Connecting...'}
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <AnimatePresence>
              {wsMessages.map((msg: ChatMessage) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    msg.senderType === 'PATIENT' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                      msg.senderType === 'PATIENT'
                        ? 'bg-emerald-600 text-white rounded-br-md'
                        : msg.senderType === 'AI'
                        ? 'bg-slate-800 border border-slate-700 text-slate-300 rounded-bl-md'
                        : 'bg-slate-800 text-white rounded-bl-md'
                    }`}
                  >
                    {msg.senderType === 'AI' && (
                      <div className="flex items-center gap-1 mb-1 text-amber-400 text-xs">
                        <Bot size={12} /> AI Assistant
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    <p className="text-xs opacity-60 mt-1">
                      {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-800">
            <div className="flex gap-3">
              <input
                ref={inputRef}
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="input-field flex-1"
                maxLength={1000}
              />
              <Button onClick={handleSend} disabled={!messageInput.trim()}>
                <Send size={18} />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center bg-slate-950">
          <div className="text-center">
            <MessageSquare className="mx-auto text-slate-700 mb-4" size={48} />
            <p className="text-slate-500">Select a conversation to start chatting</p>
          </div>
        </div>
      )}
    </div>
  );
}
