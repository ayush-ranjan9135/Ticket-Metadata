import { useChatStore } from "@/store/chatStore";
import { MessageBubble } from "./MessageBubble";
import { MessageInput } from "./MessageInput";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function ChatArea() {
  const { messages, isTyping, currentCustomer } = useChatStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  if (!currentCustomer) {
    return (
      <div className="glass-panel flex-1 flex flex-col items-center justify-center">
        <div className="w-32 h-32 mb-6 opacity-50 bg-primary/20 rounded-full flex items-center justify-center">
           <span className="text-4xl">💬</span>
        </div>
        <h2 className="text-xl font-semibold text-white mb-2">No Conversation Selected</h2>
        <p className="text-text-secondary">Start chatting with customers to resolve issues.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel flex-1 flex flex-col overflow-hidden relative">
      {/* Chat Header */}
      <div className="h-16 px-6 border-b border-white/10 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-secondary to-primary p-[2px]">
              <Image
                src={`https://i.pravatar.cc/150?u=${currentCustomer.name}`}
                alt={currentCustomer.name}
                width={40}
                height={40}
                className="w-full h-full rounded-full bg-card"
              />
            </div>
            {currentCustomer.status === 'online' && (
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-card shadow-[0_0_8px_var(--color-success)]" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-white">{currentCustomer.name}</h3>
            <span className="text-xs text-text-secondary">{currentCustomer.device}</span>
          </div>
        </div>
      </div>

      {/* Messages List */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex gap-2 text-text-secondary items-center p-3 w-fit bg-white/5 rounded-2xl rounded-tl-sm border border-white/5"
          >
            <div className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <MessageInput />
    </div>
  );
}
