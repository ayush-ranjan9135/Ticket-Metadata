import { Message } from "@/store/chatStore";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import { Check, CheckCheck } from "lucide-react";
import DOMPurify from "isomorphic-dompurify";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isStaff = message.sender === "staff";
  
  // Sanitize text output for security
  const cleanText = DOMPurify.sanitize(message.text);

  const timeString = new Date(message.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn("flex w-full", isStaff ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[75%] px-4 py-3 relative group flex flex-col gap-1 shadow-sm",
          isStaff
            ? "bg-primary text-black rounded-2xl rounded-tr-sm"
            : "bg-card border border-border text-white rounded-2xl rounded-tl-sm"
        )}
      >
        <div 
          className="text-[14px] leading-relaxed"
          dangerouslySetInnerHTML={{ __html: cleanText }}
        />
        <div 
          suppressHydrationWarning
          className={cn(
            "text-[10px] flex items-center justify-end gap-1 mt-1 opacity-70",
            isStaff ? "text-black/70" : "text-text-secondary"
          )}
        >
          {timeString}
          {isStaff && (
            <span>
              {message.read ? <CheckCheck className="w-3 h-3 text-black" /> : <Check className="w-3 h-3 text-black/70" />}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
