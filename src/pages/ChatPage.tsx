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
      <div className={`${activeSession ? 'hidden md:flex' : 'flex'} w-full md:w-80 flex-col border-r border-theme-primary-light bg-white`}>
        <div className="p-4 border-b border-theme-primary-light/50">
          <h2 className="text-lg font-bold text-theme-text">Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {sessions && sessions.length > 0 ? (
            sessions.map((session) => (
              <button
                key={session.id}
                onClick={() => setActiveSession(session.id)}
                className={`w-full flex items-center gap-3 p-4 hover:bg-theme-primary-light/30 transition-colors text-left ${
                  activeSession === session.id ? 'bg-theme-primary-light/50 border-l-2 border-theme-primary' : ''
                }`}
              >
                <Avatar fallback="D" size="md" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-theme-text truncate">
                    Dr. {session.doctor?.name || 'Unknown'}
                  </p>
                  <p className="text-xs font-medium text-theme-muted truncate">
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
              <Bot className="mx-auto text-theme-muted/50 mb-3" size={36} />
              <p className="text-theme-muted font-medium text-sm">No conversations yet</p>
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
        <div className="flex-1 flex flex-col bg-theme-bg">
          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b border-theme-primary-light bg-white">
            <button
              onClick={() => setActiveSession(null)}
              className="md:hidden p-2 hover:bg-theme-primary-light/50 rounded-lg text-theme-muted"
            >
              <ArrowLeft size={20} />
            </button>
            <Avatar fallback="D" size="sm" />
            <div className="flex-1">
              <p className="font-bold text-theme-text">
                Dr. {activeSessionData?.doctor?.name || 'Unknown'}
              </p>
              <p className="text-xs font-medium text-theme-primary">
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
                    className={`max-w-[70%] rounded-2xl px-4 py-3 shadow-sm ${
                      msg.senderType === 'PATIENT'
                        ? 'bg-theme-primary text-white rounded-br-sm'
                        : msg.senderType === 'AI'
                        ? 'bg-white border border-theme-primary-light/50 text-theme-text rounded-bl-sm'
                        : 'bg-white border border-theme-primary-light/50 text-theme-text rounded-bl-sm'
                    }`}
                  >
                    {msg.senderType === 'AI' && (
                      <div className="flex items-center gap-1 mb-1 text-theme-primary font-semibold text-xs">
                        <Bot size={14} /> AI Assistant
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
          <div className="p-4 border-t border-theme-primary-light bg-white">
            <div className="flex gap-3">
              <input
                ref={inputRef}
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="w-full bg-theme-bg border border-theme-primary-light/50 focus:border-theme-primary rounded-xl px-4 py-3 text-sm text-theme-text placeholder:text-theme-muted outline-none transition-all shadow-sm"
                maxLength={1000}
              />
              <Button onClick={handleSend} disabled={!messageInput.trim()}>
                <Send size={18} />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center bg-theme-bg">
          <div className="text-center">
            <MessageSquare className="mx-auto text-theme-muted/30 mb-4" size={48} />
            <p className="text-theme-muted font-medium">Select a conversation to start chatting</p>
          </div>
        </div>
      )}
    </div>
  );
}
