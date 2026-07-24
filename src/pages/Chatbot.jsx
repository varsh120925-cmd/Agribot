import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, Send } from "lucide-react";
import { Card, SectionHeader, inputCls } from "../components/ui.jsx";
import { reply, ACCENTS } from "../data/mockData.js";

const suggestions = ["Should I irrigate today?", "What fertilizer should I use?", "Any pest risk this week?", "How's the market for cotton?"];

export default function Chatbot({ t }) {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi, I'm AgriBot 🌱 — ask me anything about your farm today." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: reply(userMsg.text) }]);
      setTyping(false);
    }, 900);
  };

  return (
    <div>
      <SectionHeader t={t} eyebrow="Conversational AI" title="Ask AgriBot" accent={ACCENTS.chatbot} icon={MessageCircle}
        desc="Plain-language answers about your farm, powered by the same data behind every other tab." />
      <Card t={t} glow={ACCENTS.chatbot} className="flex flex-col h-[520px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                m.role === "user"
                  ? "bg-gradient-to-r from-emerald-500 to-cyan-600 text-white rounded-br-sm"
                  : `${t.chatBubble} ${t.textMain} rounded-bl-sm`
              }`}>{m.text}</div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className={`px-4 py-3 rounded-2xl rounded-bl-sm ${t.chatBubble} flex gap-1`}>
                {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
        <div className={`px-5 py-2 flex gap-2 flex-wrap border-t ${t.cardBorder}`}>
          {suggestions.map((s) => (
            <button key={s} onClick={() => setInput(s)} className={`text-xs px-3 py-1.5 rounded-full border ${t.cardBorder} ${t.textMuted} hover:${t.textMain}`}>{s}</button>
          ))}
        </div>
        <div className={`p-4 border-t ${t.cardBorder} flex gap-2`}>
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about irrigation, pests, prices..." className={inputCls(t)} />
          <button onClick={send} className="px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 text-white shrink-0"><Send className="h-4 w-4" /></button>
        </div>
      </Card>
    </div>
  );
}
