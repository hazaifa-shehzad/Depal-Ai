import { motion } from "framer-motion";
import { FiCpu, FiUser } from "react-icons/fi";
import { cn } from "@/lib/utils";
import type { ChatMessageItem } from "@/types/lms";

export function ChatMessage({ message }: { message: ChatMessageItem }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex gap-3", isUser && "flex-row-reverse")}
    >
      <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl text-sm", isUser ? "bg-slate-950 text-white" : "bg-blue-50 text-blue-600")}>
        {isUser ? <FiUser /> : <FiCpu />}
      </div>
      <div className={cn("max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6", isUser ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700")}>
        <p>{message.content}</p>
        <p className={cn("mt-2 text-xs", isUser ? "text-slate-300" : "text-slate-400")}>{message.timestamp}</p>
      </div>
    </motion.div>
  );
}
