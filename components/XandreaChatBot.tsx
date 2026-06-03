"use client";

import { FormEvent, KeyboardEvent, useRef, useState } from "react";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

const welcomeMessage: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hello, I'm the Xandrea AI Assistant. I can help answer questions about our companies, services, and corporate background.",
};

const unavailableMessage =
  "The assistant is currently unavailable. Please try again later.";

export default function XandreaChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const openChat = () => {
    setIsOpen(true);
    window.setTimeout(() => inputRef.current?.focus(), 100);
  };

  const sendMessage = async () => {
    const message = input.trim();

    if (!message || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error("Chat request failed");
      }

      const data = (await response.json()) as { reply?: string };

      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.reply || unavailableMessage,
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: unavailableMessage,
        },
      ]);
    } finally {
      setIsLoading(false);
      window.setTimeout(() => inputRef.current?.focus(), 80);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage();
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end sm:bottom-6 sm:right-6">
      {isOpen ? (
        <section
          aria-label="Xandrea AI Assistant"
          className="mb-4 flex h-[min(620px,calc(100vh-112px))] w-[calc(100vw-24px)] flex-col overflow-hidden rounded-[8px] border border-xandrea-gold/35 bg-white shadow-xh-chat sm:w-[360px]"
        >
          <header className="flex items-start justify-between gap-4 bg-xandrea-navy px-5 py-4 text-white">
            <div>
              <h2 className="m-0 font-sans text-[15px] font-semibold leading-tight tracking-[0] text-white">
                Xandrea AI Assistant
              </h2>
              <p className="m-0 mt-1 font-sans text-[12px] leading-snug text-xandrea-goldLight">
                Ask about our companies and services
              </p>
            </div>
            <button
              type="button"
              aria-label="Minimize chat"
              onClick={() => setIsOpen(false)}
              className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/10 text-lg leading-none text-white transition hover:bg-white/20"
            >
              -
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-xandrea-ivory px-4 py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <p
                  className={`m-0 max-w-[82%] whitespace-pre-line rounded-[8px] px-4 py-3 font-sans text-[13px] leading-relaxed tracking-[0] ${
                    message.role === "user"
                      ? "bg-xandrea-navy text-white"
                      : "border border-black/10 bg-white text-slate-800"
                  }`}
                >
                  {message.content}
                </p>
              </div>
            ))}
            {isLoading ? (
              <div className="flex justify-start">
                <p className="m-0 rounded-[8px] border border-black/10 bg-white px-4 py-3 font-sans text-[13px] leading-relaxed tracking-[0] text-slate-600">
                  Thinking...
                </p>
              </div>
            ) : null}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 border-t border-black/10 bg-white p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Ask a question..."
              aria-label="Ask Xandrea AI Assistant"
              disabled={isLoading}
              className="min-w-0 flex-1 rounded-[8px] border border-black/15 px-3 py-2 font-sans text-[14px] tracking-[0] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-xandrea-gold focus:ring-2 focus:ring-xandrea-gold/25 disabled:bg-slate-100"
            />
            <button
              type="submit"
              disabled={isLoading || input.trim().length === 0}
              className="rounded-[8px] bg-xandrea-gold px-4 py-2 font-sans text-[13px] font-semibold tracking-[0] text-xandrea-navy transition hover:bg-xandrea-goldLight disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        aria-label={isOpen ? "Close Xandrea AI Assistant" : "Open Xandrea AI Assistant"}
        onClick={isOpen ? () => setIsOpen(false) : openChat}
        className="grid h-16 w-16 place-items-center rounded-full border border-xandrea-gold/60 bg-xandrea-navy font-sans text-[15px] font-semibold tracking-[0] text-xandrea-goldLight shadow-xh-chat transition hover:-translate-y-0.5 hover:bg-xandrea-navySoft"
      >
        AI
      </button>
    </div>
  );
}
