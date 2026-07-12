"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Paperclip, Smile, Send } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import DOMPurify from "dompurify";
import { trackAction } from "@/utils/telemetry";

const messageSchema = z.object({
  message: z.string().min(1, "Message cannot be empty"),
});

type MessageFormValues = z.infer<typeof messageSchema>;

export function MessageInput() {
  const { addMessage } = useChatStore();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = useForm<MessageFormValues>({
    resolver: zodResolver(messageSchema),
    defaultValues: { message: "" },
    mode: "onChange",
  });

  const onSubmit = (data: MessageFormValues) => {
    const cleanText = DOMPurify.sanitize(data.message);
    if (!cleanText.trim()) {
      reset();
      return;
    }

    addMessage({
      /* eslint-disable react-hooks/purity */
      id: Date.now().toString(),
      text: cleanText,
      sender: "staff",
      timestamp: new Date().toISOString(),
      /* eslint-enable react-hooks/purity */
    });
    
    trackAction("Chat Message Sent");
    reset();
  };

  return (
    <div className="p-4 border-t border-white/10 shrink-0 bg-background/50">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex items-end gap-3"
      >
        <button
          type="button"
          aria-label="Attach File"
          className="p-3 text-text-secondary hover:text-white hover:bg-white/5 rounded-xl transition-colors shrink-0"
        >
          <Paperclip className="w-5 h-5" />
        </button>

        <div className="flex-1 relative">
          <input
            {...register("message")}
            type="text"
            aria-label="Chat Message Input"
            placeholder="Type a message..."
            className={cn(
              "w-full bg-card border rounded-xl px-4 py-3 text-sm text-white placeholder-text-secondary focus:outline-none focus:ring-2 transition-all",
              errors.message
                ? "border-error focus:ring-error/50"
                : "border-white/10 focus:ring-primary/50"
            )}
            autoComplete="off"
          />
          <button
            type="button"
            aria-label="Insert Emoji"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white transition-colors"
          >
            <Smile className="w-5 h-5" />
          </button>
        </div>

        <motion.button
          type="submit"
          aria-label="Send Message"
          disabled={!isValid || isSubmitting}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "p-3 rounded-xl flex items-center justify-center shrink-0 transition-all",
            isValid
              ? "bg-primary text-white shadow-[0_0_15px_var(--color-accent-glow)]"
              : "bg-white/5 text-text-secondary cursor-not-allowed"
          )}
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </form>
      {errors.message && (
        <p className="text-error text-xs mt-2 pl-14">{errors.message.message}</p>
      )}
    </div>
  );
}
