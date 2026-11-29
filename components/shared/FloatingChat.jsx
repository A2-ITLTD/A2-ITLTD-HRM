"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Bot, Mail, Send, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useSiteSettings } from "@/context/SiteSettingsContext";
import { fetchChatbotFaqs } from "@/lib/api/chatbotFaqs";
import { useCachedData } from "@/lib/useCachedData";

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "can", "do", "does", "for", "how", "i", "in",
  "is", "it", "me", "my", "of", "on", "or", "our", "the", "to", "we",
  "what", "you", "your", "about", "have", "has", "with",
]);

const SYNONYMS = {
  price: "cost",
  pricing: "cost",
  charges: "cost",
  quote: "cost",
  budget: "cost",
  website: "development",
  websites: "development",
  store: "ecommerce",
  stores: "ecommerce",
  app: "mobile",
  apps: "mobile",
};

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function meaningfulTokens(value) {
  return normalize(value)
    .split(" ")
    .filter(Boolean)
    .map((word) => SYNONYMS[word] || word)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}

function bigrams(words) {
  return new Set(words.slice(1).map((word, index) => `${words[index]} ${word}`));
}

function matchQuestion(message, faqs) {
  const asked = meaningfulTokens(message);
  if (asked.length === 0) return null;

  const askedPairs = bigrams(asked);
  let best = null;
  let bestScore = 0;

  for (const faq of faqs) {
    const question = meaningfulTokens(faq.question);
    if (question.length === 0) continue;

    const matched = asked.filter((word) =>
      question.some(
        (candidate) => candidate === word || candidate.startsWith(word.slice(0, 4)),
      ),
    ).length;
    const overlap = matched / Math.max(asked.length, question.length);
    const phraseBonus = [...askedPairs].some((pair) => bigrams(question).has(pair)) ? 0.15 : 0;
    const score = overlap + phraseBonus;

    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }

  return bestScore >= 0.45 ? best : null;
}

function detectIntent(message) {
  const text = normalize(message);

  if (/\b(hello|hi|hey|greetings|good morning|good afternoon)\b/.test(text)) {
    return "Hi there! I'm the A2IT assistant. Ask me about our services or pick a question below.";
  }
  if (/\b(your name|who are you|what are you)\b/.test(text)) {
    return "I'm the A2IT assistant — here to answer questions about A2IT's services and help you reach our team.";
  }
  if (/\b(whatsapp|whats app)\b/.test(text)) {
    return { text: "You can message us on WhatsApp — tap the button below.", actions: "whatsapp" };
  }
  if (/\b(contact|human|person|someone|call|phone|email|reach)\b/.test(text)) {
    return { text: "Here's how to reach our team:", actions: true };
  }

  return null;
}

export default function FloatingChat() {
  const site = useSiteSettings();
  const reduceMotion = useReducedMotion();
  const { data: faqs } = useCachedData("chatbot-faqs", fetchChatbotFaqs, []);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "bot",
      text: "Hi! I'm the A2IT assistant. Ask me about our services, or pick a question below.",
    },
  ]);
  const messagesRef = useRef(null);
  const messageIdRef = useRef(0);
  const launcherRef = useRef(null);
  const botIconRef = useRef(null);
  const headX = useMotionValue(0);
  const headY = useMotionValue(0);
  const headRotate = useMotionValue(0);
  const smoothX = useSpring(headX, { stiffness: 180, damping: 18 });
  const smoothY = useSpring(headY, { stiffness: 180, damping: 18 });
  const smoothRotate = useSpring(headRotate, { stiffness: 180, damping: 18 });

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const container = messagesRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages, open]);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const onPointerMove = (event) => {
      const button = launcherRef.current;
      if (!button) return;
      const bounds = button.getBoundingClientRect();
      const dx = event.clientX - (bounds.left + bounds.width / 2);
      const dy = event.clientY - (bounds.top + bounds.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      const radius = 240;

      if (distance > radius) {
        headX.set(0);
        headY.set(0);
        headRotate.set(0);
        botIconRef.current?.style.setProperty("--eye-x", "0px");
        botIconRef.current?.style.setProperty("--eye-y", "0px");
        return;
      }

      const strength = 1 - distance / radius;
      headX.set((dx / distance) * 6 * strength);
      headY.set((dy / distance) * 6 * strength);
      headRotate.set((dx / distance) * 10 * strength);
      botIconRef.current?.style.setProperty("--eye-x", `${(dx / distance) * 2 * strength}px`);
      botIconRef.current?.style.setProperty("--eye-y", `${(dy / distance) * 1.5 * strength}px`);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [reduceMotion, headX, headY, headRotate]);

  const whatsappDigits = String(site?.whatsapp || "").replace(/[^\d]/g, "");
  const whatsappUrl = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent("Hi A2IT, I have a question about your services.")}`
    : "";

  const send = (value) => {
    const text = String(value || "").trim();
    if (!text) return;
    const stamp = (messageIdRef.current += 1);
    const intent = detectIntent(text);
    const questionMatch = intent ? null : matchQuestion(text, faqs);
    let reply;

    if (typeof intent === "string") {
      reply = { text: intent };
    } else if (intent) {
      reply = intent.actions === "whatsapp" && !whatsappDigits
        ? { text: intent.text, actions: true }
        : intent;
    } else if (questionMatch) {
      reply = { text: questionMatch.answer };
    } else {
      reply = {
        text: "I couldn't find a matching question. You can reach our team directly:",
        actions: true,
      };
    }

    setMessages((current) => [
      ...current,
      { id: `user-${stamp}`, role: "user", text },
      { id: `bot-${stamp}`, role: "bot", ...reply },
    ]);
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12, scale: reduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 8, scale: reduceMotion ? 1 : 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
            role="dialog"
            aria-label="A2IT chat assistant"
            className="fixed bottom-28 right-5 z-[60] flex h-[min(520px,calc(100vh-9rem))] w-[min(370px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.4)] sm:right-6"
          >
            <div className="flex items-center gap-3 bg-[linear-gradient(115deg,#07111f_0%,#0b1830_100%)] px-4 py-3 text-white">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-600/25 text-blue-200">
                <Bot aria-hidden="true" className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">A2IT Assistant</p>
                <p className="flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Online · answers instantly
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="grid h-8 w-8 place-items-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div ref={messagesRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-3 py-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${
                      message.role === "user"
                        ? "bg-blue-600 text-white"
                        : "border border-slate-200 bg-white text-slate-700 shadow-sm"
                    }`}
                  >
                    <p className="whitespace-pre-line">{message.text}</p>
                    {message.actions && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {whatsappUrl && (
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                          >
                            <FaWhatsapp aria-hidden="true" className="h-3.5 w-3.5" />
                            WhatsApp
                          </a>
                        )}
                        {message.actions !== "whatsapp" && (
                          <>
                            <a
                              href={`mailto:${site?.email || "info@a2itltd.com"}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                            >
                              <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                              Email
                            </a>
                            <Link
                              href="/contact"
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                            >
                              Contact form
                              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                            </Link>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && faqs.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {faqs.slice(0, 4).map((faq) => (
                    <button
                      key={faq._id}
                      type="button"
                      onClick={() => send(faq.question)}
                      className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-blue-700 transition hover:border-blue-400 hover:bg-blue-50"
                    >
                      {faq.question}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-3"
            >
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Type your question..."
                aria-label="Your message"
                className="min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send aria-hidden="true" className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="group fixed bottom-6 right-5 z-[60] sm:right-6">
        <span className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full border border-white/10 bg-[#0b1728] px-4 py-2.5 text-sm font-semibold text-white opacity-0 shadow-[0_14px_30px_-12px_rgba(7,17,31,0.9)] transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100">
          {open ? "Close chat" : "Chat with us"}
        </span>
        <button
          ref={launcherRef}
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Close chat assistant" : "Chat with us"}
          aria-expanded={open}
          style={{ borderRadius: "9999px" }}
          className="relative grid h-16 w-16 place-items-center rounded-full border border-white/15 bg-[linear-gradient(135deg,#0b1830_0%,#172a4d_100%)] text-white shadow-[0_18px_40px_-12px_rgba(7,17,31,0.9)] transition duration-200 hover:scale-105 hover:border-blue-400/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
        >
          {open ? (
            <X aria-hidden="true" className="h-7 w-7 text-slate-200" />
          ) : (
            <>
              <motion.span
                style={{ x: smoothX, y: smoothY, rotate: smoothRotate }}
                className="grid place-items-center"
              >
                <Bot
                  ref={botIconRef}
                  aria-hidden="true"
                  className="chat-bot-icon h-8 w-8 text-blue-100"
                />
              </motion.span>
              <span className="absolute right-1 top-1 h-3 w-3 rounded-full border-[3px] border-[#0b1830] bg-emerald-400" />
            </>
          )}
        </button>
      </div>
    </>
  );
}
