"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Menu, ShieldCheck, Sparkles } from "lucide-react";
import {
  UserBubble,
  AISummaryBubble,
  RecommendationCard,
  TalkingPointsCard,
  TypingIndicator,
} from "@/components/ChatComponents";
import { generateMockResponse, AIResponse } from "@/lib/mockAI";
import { sampleClientProfiles } from "@/lib/products";

type ChatItem =
  | { type: "user"; text: string }
  | { type: "ai"; data: AIResponse };

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatItem[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function handleSend(text?: string) {
    const value = (text ?? input).trim();
    if (!value || loading) return;

    setMessages((prev) => [...prev, { type: "user", text: value }]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const response = generateMockResponse(value);
      setMessages((prev) => [...prev, { type: "ai", data: response }]);
      setLoading(false);
    }, 1100);
  }

  return (
    <div className="flex h-dvh w-full flex-col bg-white">
      <header className="flex shrink-0 items-center justify-between border-b border-gray-100 bg-[#1F2A44] px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C8A24A]/15">
            <ShieldCheck className="h-5 w-5 text-[#C8A24A]" />
          </div>
          <div>
            <p className="text-[15px] font-semibold leading-tight text-white">InsureMate</p>
            <p className="text-[11px] leading-tight text-white/60">AI Asisten Agen AXA</p>
          </div>
        </div>
        <button className="flex h-9 w-9 items-center justify-center rounded-xl text-white/70 active:bg-white/10">
          <Menu className="h-5 w-5" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto py-4">
        {messages.length === 0 ? (
          <EmptyState onPick={(p) => handleSend(p)} />
        ) : (
          <div className="flex flex-col gap-4">
            {messages.map((m, i) =>
              m.type === "user" ? (
                <UserBubble key={i} text={m.text} />
              ) : (
                <div key={i} className="flex flex-col gap-3">
                  <AISummaryBubble text={m.data.summary} />
                  {m.data.recommendations.map((rec, j) => (
                    <RecommendationCard key={j} rec={rec} index={j} />
                  ))}
                  <TalkingPointsCard points={m.data.talkingPoints} />
                </div>
              )
            )}
            {loading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>
        )}
      </main>

      <div className="shrink-0 border-t border-gray-100 bg-white px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ketik profil calon nasabah..."
            rows={1}
            className="max-h-28 flex-1 resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-[15px] leading-relaxed text-gray-900 placeholder:text-gray-400 focus:border-[#1F2A44] focus:outline-none focus:ring-1 focus:ring-[#1F2A44]"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1F2A44] text-white transition active:scale-95 disabled:opacity-40"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-1.5 text-center text-[10.5px] text-gray-400">
          Rekomendasi AI bersifat panduan. Selalu verifikasi dengan dokumen resmi AXA.
        </p>
      </div>
    </div>
  );
}

function EmptyState({ onPick }: { onPick: (text: string) => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1F2A44]">
        <Sparkles className="h-8 w-8 text-[#C8A24A]" />
      </div>
      <h2 className="text-[18px] font-semibold text-gray-900">Halo, Agen!</h2>
      <p className="mt-1.5 max-w-xs text-[13.5px] leading-relaxed text-gray-500">
        Ceritakan profil calon nasabah Anda &mdash; usia, pekerjaan, kebutuhan, dan budget premi.
        AI akan merekomendasikan produk AXA terbaik beserta perbandingannya dengan kompetitor.
      </p>

      <div className="mt-6 w-full space-y-2">
        <p className="text-left text-[12px] font-semibold uppercase tracking-wide text-gray-400">
          Coba contoh profil
        </p>
        {sampleClientProfiles.map((p, i) => (
          <button
            key={i}
            onClick={() => onPick(p)}
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-left text-[13px] leading-relaxed text-gray-600 shadow-sm active:bg-gray-50"
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
