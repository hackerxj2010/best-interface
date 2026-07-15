import { Sparkle, User } from "lucide-react";
import React from "react";
import type { ChatMessage } from "../types";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface Props {
  message: ChatMessage;
  isStreaming?: boolean;
}

export function MessageBubble({ message, isStreaming }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 animate-fade-in ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {/* Avatar */}
      {!isUser && (
        <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-(--accent) text-(--accent-text)">
          <Sparkle size={12} strokeWidth={2} />
        </div>
      )}
      {isUser && (
        <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-(--bg-active) text-(--text-tertiary)">
          <User size={12} strokeWidth={2} />
        </div>
      )}

      {/* Content */}
      <div className={`flex-1 min-w-0 ${message.error ? "text-(--danger)" : ""}`}>
        <div className={`text-[14px] leading-[1.7] ${
          isUser
            ? "bg-(--bg-hover) rounded-2xl rounded-bl-md px-3.5 py-2.5 max-w-[80%]"
            : "msg-content"
        }`}>
          <MarkdownRenderer content={message.content} />
          {isStreaming && (
            <span className="inline-flex items-center gap-1 ml-1 text-(--accent)">
              <span className="w-1 h-1 rounded-full bg-current animate-pulse" style={{ animationDelay: "0s" }} />
              <span className="w-1 h-1 rounded-full bg-current animate-pulse" style={{ animationDelay: "0.2s" }} />
              <span className="w-1 h-1 rounded-full bg-current animate-pulse" style={{ animationDelay: "0.4s" }} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
