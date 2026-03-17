"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, RotateCcw, StopCircle, Loader2, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { MarkdownRenderer } from "./MarkdownRenderer";

type Role = "user" | "assistant";

interface Message {
  id: string;
  role: Role;
  content: string;
  thinking?: string;
  error?: boolean;
}

const SUGGESTED_QUESTIONS = [
  "解释一下量子计算的基本原理",
  "帮我写一个 TypeScript 的快速排序算法",
  "什么是 React Server Components？",
  "如何优化 Next.js 应用的性能？",
  "管理 PocketBase 数据,列表预填充100条数据",
  "打开 PocketBase 数据管理器"
];

export default function AgentChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text: string) {
    if (!text.trim() || isStreaming) return;

    const userMsg: Message = {
      id: Math.random().toString(36).slice(2),
      role: "user",
      content: text.trim(),
    };

    const assistantMsg: Message = {
      id: Math.random().toString(36).slice(2),
      role: "assistant",
      content: "",
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput("");
    setIsStreaming(true);

    const history = [
      ...messages.map((m) => ({ role: m.role, content: m.content })),
      { role: "user" as const, content: text.trim() },
    ];

    abortRef.current = new AbortController();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: abortRef.current.signal,
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const payload = line.slice(6);
          if (payload === "[DONE]") break;

          const parsed = JSON.parse(payload);
          if (parsed.error) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsg.id
                  ? { ...m, content: `错误：${parsed.error}`, error: true }
                  : m
              )
            );
            return;
          }
          if (parsed.thinking) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsg.id
                  ? { ...m, thinking: (m.thinking ?? "") + parsed.thinking }
                  : m
              )
            );
          }
          if (parsed.text) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsg.id
                  ? { ...m, content: m.content + parsed.text }
                  : m
              )
            );
          }
        }
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsg.id
            ? { ...m, content: "请求失败，请重试。", error: true }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
      textareaRef.current?.focus();
    }
  }

  function stopStreaming() {
    abortRef.current?.abort();
    setIsStreaming(false);
  }

  function clearChat() {
    if (isStreaming) stopStreaming();
    setMessages([]);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  const isEmpty = messages.length === 0;

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="shrink-0 border-b bg-card px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Bot className="size-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-none">AI 助手</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              由 Qwen 大模型驱动
            </p>
          </div>
        </div>

        {!isEmpty && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearChat}
            className="text-muted-foreground gap-1.5"
          >
            <RotateCcw className="size-3.5" />
            新对话
          </Button>
        )}
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {isEmpty ? (
          /* Welcome screen */
          <div className="flex flex-col items-center justify-center h-full px-4 pb-8">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <Bot className="size-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold mb-2">有什么可以帮你的？</h1>
            <p className="text-muted-foreground text-sm mb-8 text-center">
              我可以回答问题、编写代码、分析数据，以及更多
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-xl">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-left px-4 py-3 rounded-xl border border-border bg-card hover:bg-accent hover:border-accent-foreground/20 transition-colors text-sm text-foreground"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="shrink-0 border-t bg-card px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex gap-2 items-end">
            <div className="flex-1 relative">
              <Textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="输入消息… (Enter 发送，Shift+Enter 换行)"
                rows={1}
                className="resize-none min-h-[44px] max-h-40 py-2.5 pr-2 overflow-y-auto"
                style={{ fieldSizing: "content" } as React.CSSProperties}
                disabled={isStreaming}
              />
            </div>
            {isStreaming ? (
              <Button
                variant="destructive"
                size="icon"
                onClick={stopStreaming}
                className="size-11 shrink-0"
              >
                <StopCircle className="size-4" />
              </Button>
            ) : (
              <Button
                size="icon"
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                className="size-11 shrink-0"
              >
                <Send className="size-4" />
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground text-center mt-2">
            AI 可能会出错，请对重要信息进行核实
          </p>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  const [thinkingExpanded, setThinkingExpanded] = useState(false);

  return (
    <div className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <Avatar className="size-8 shrink-0 mt-0.5">
        {isUser ? (
          <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
            <User className="size-4" />
          </AvatarFallback>
        ) : (
          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
            <Bot className="size-4" />
          </AvatarFallback>
        )}
      </Avatar>

      <div className="max-w-[80%] flex flex-col gap-1.5">
        {/* Thinking block */}
        {!isUser && message.thinking && (
          <div className="rounded-xl border border-border bg-muted/50 text-xs text-muted-foreground overflow-hidden">
            <button
              className="w-full flex items-center gap-1.5 px-3 py-2 hover:bg-muted/80 transition-colors text-left"
              onClick={() => setThinkingExpanded((v) => !v)}
            >
              {thinkingExpanded ? (
                <ChevronDown className="size-3 shrink-0" />
              ) : (
                <ChevronRight className="size-3 shrink-0" />
              )}
              <span>思考过程</span>
            </button>
            {thinkingExpanded && (
              <pre className="px-3 pb-3 whitespace-pre-wrap font-sans leading-relaxed border-t border-border">
                {message.thinking}
              </pre>
            )}
          </div>
        )}

        {/* Thinking-in-progress indicator (no content yet) */}
        {!isUser && !message.content && !message.thinking && !message.error && (
          <div className="rounded-2xl rounded-tl-sm px-4 py-2.5 bg-muted text-foreground text-sm">
            <span className="opacity-50 flex items-center gap-1.5">
              <Loader2 className="size-3 animate-spin" />
              思考中…
            </span>
          </div>
        )}

        {/* Thinking indicator while streaming (has thinking but no answer yet) */}
        {!isUser && !message.content && message.thinking && !message.error && (
          <div className="flex items-center gap-1.5 px-4 py-2 bg-muted rounded-2xl rounded-tl-sm text-xs text-muted-foreground">
            <Loader2 className="size-3 animate-spin" />
            思考中…
          </div>
        )}

        {/* Main content */}
        {message.content && (
          <div
            className={cn(
              "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
              isUser && "whitespace-pre-wrap",
              isUser
                ? "bg-primary text-primary-foreground rounded-tr-sm"
                : message.error
                ? "bg-destructive/10 text-destructive border border-destructive/20 rounded-tl-sm"
                : "bg-muted text-foreground rounded-tl-sm"
            )}
          >
            {isUser || message.error ? (
              message.content
            ) : (
              <MarkdownRenderer content={message.content} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
