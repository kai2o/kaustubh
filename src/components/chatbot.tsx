"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, CalendarDays, Mail, MessageCircle, Send, X } from "lucide-react";
import { SiFiverr } from "react-icons/si";
import { profile } from "@/data/profile";

type Sender = "bot" | "user";

type Message = {
  id: number;
  from: Sender;
  text: string;
};

type Step = "choose" | "name" | "email" | "date" | "time" | "topic" | "done";

let idCounter = 0;
const nextId = () => ++idCounter;

const initialMessages: Message[] = [
  { id: nextId(), from: "bot", text: "Hi! I'm Kaustubh's meeting assistant." },
  {
    id: nextId(),
    from: "bot",
    text: "I can help you request a meeting. Pick an option below.",
  },
];

function todayISO() {
  const d = new Date();
  const offset = d.getTimezoneOffset();
  return new Date(d.getTime() - offset * 60000).toISOString().slice(0, 10);
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [step, setStep] = useState<Step>("choose");
  const [input, setInput] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [topic, setTopic] = useState("");

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, open, step]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open && step !== "choose" && step !== "done") {
      inputRef.current?.focus();
    }
  }, [open, step]);

  const pushUser = (text: string) =>
    setMessages((prev) => [...prev, { id: nextId(), from: "user", text }]);
  const pushBot = (text: string) =>
    setMessages((prev) => [...prev, { id: nextId(), from: "bot", text }]);

  const startBooking = () => {
    pushUser("Set up a meeting");
    pushBot("Great — what's your name?");
    setInput("");
    setStep("name");
  };

  const resetChat = () => {
    setMessages(initialMessages);
    setStep("choose");
    setInput("");
    setName("");
    setEmail("");
    setDate("");
    setTime("");
    setTopic("");
  };

  const mailtoHref = useMemo(() => {
    if (step !== "done") return "";
    const subject = `Meeting request — ${name || "Website visitor"}`;
    const body = [
      "Hi Kaustubh,",
      "",
      "I'd like to schedule a meeting.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Preferred date: ${date}`,
      `Preferred time: ${time}`,
      `Topic: ${topic || "General inquiry"}`,
      "",
      "Thanks!",
    ].join("\n");
    return `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }, [step, name, email, date, time, topic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = input.trim();

    if (step === "name") {
      if (!value) {
        pushBot("Please tell me your name so I know who I'm talking to.");
        return;
      }
      setName(value);
      pushUser(value);
      pushBot(`Nice to meet you, ${value}. What's your email?`);
      setInput("");
      setStep("email");
      return;
    }

    if (step === "email") {
      if (!/^\S+@\S+\.\S+$/.test(value)) {
        pushBot("That email doesn't look right. Try something like name@example.com.");
        return;
      }
      setEmail(value);
      pushUser(value);
      pushBot("Preferred date for the meeting?");
      setInput("");
      setStep("date");
      return;
    }

    if (step === "date") {
      if (!value) {
        pushBot("Pick a date for the meeting (today or later).");
        return;
      }
      setDate(value);
      pushUser(value);
      pushBot("What time works for you? (your local time)");
      setInput("");
      setStep("time");
      return;
    }

    if (step === "time") {
      if (!value) {
        pushBot("Pick a time for the meeting.");
        return;
      }
      setTime(value);
      pushUser(value);
      pushBot("Last thing — what would you like to discuss? (optional)");
      setInput("");
      setStep("topic");
      return;
    }

    if (step === "topic") {
      const finalTopic = value || "General inquiry";
      setTopic(finalTopic);
      pushUser(value || "General inquiry");
      pushBot(
        "All set! Click the button below to open your email app with the meeting request pre-filled — just hit send and Kaustubh will confirm."
      );
      setInput("");
      setStep("done");
    }
  };

  const inputType =
    step === "date" ? "date" : step === "time" ? "time" : step === "email" ? "email" : "text";

  const placeholder =
    step === "name"
      ? "Your name"
      : step === "email"
      ? "you@example.com"
      : step === "topic"
      ? "Optional — what's it about?"
      : "";

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close meeting assistant" : "Open meeting assistant"}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-lg shadow-accent/25 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Meeting assistant"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-24 right-5 z-[60] flex h-[min(540px,72vh)] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-background shadow-xl dark:border-slate-700/70"
          >
            <div className="flex items-center gap-3 border-b border-slate-200/60 px-4 py-3 dark:border-slate-700/60">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Bot className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground">Meet with Kaustubh</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Meeting assistant
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-foreground dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="flex-1 space-y-3 overflow-y-auto p-4"
              aria-live="polite"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                      m.from === "user"
                        ? "bg-accent text-accent-foreground"
                        : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {step === "choose" && (
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    onClick={startBooking}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
                  >
                    <CalendarDays className="h-3.5 w-3.5" /> Set up a meeting
                  </button>
                  <a
                    href={profile.links.fiverr}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/70 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-accent hover:text-accent dark:border-slate-700/70 dark:text-slate-300"
                  >
                    <SiFiverr className="h-3.5 w-3.5" aria-hidden="true" />
                    Hire on Fiverr
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/70 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-accent hover:text-accent dark:border-slate-700/70 dark:text-slate-300"
                  >
                    <Mail className="h-3.5 w-3.5" /> Send an email
                  </a>
                </div>
              )}

              {step === "done" && (
                <div className="space-y-2 pt-1">
                  <a
                    href={mailtoHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
                  >
                    <Mail className="h-4 w-4" /> Send meeting request
                  </a>
                  <div className="flex gap-2">
                    <a
                      href={profile.links.fiverr}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-200/70 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-accent hover:text-accent dark:border-slate-700/70 dark:text-slate-300"
                    >
                      <SiFiverr className="h-3.5 w-3.5" aria-hidden="true" />
                      Or message on Fiverr
                    </a>
                    <button
                      onClick={resetChat}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-200/70 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-accent hover:text-accent dark:border-slate-700/70 dark:text-slate-300"
                    >
                      Start over
                    </button>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {step !== "choose" && step !== "done" && (
              <form
                onSubmit={handleSubmit}
                className="flex gap-2 border-t border-slate-200/60 p-3 dark:border-slate-700/60"
              >
                <input
                  key={step}
                  ref={inputRef}
                  type={inputType}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  min={step === "date" ? todayISO() : undefined}
                  placeholder={placeholder}
                  className="min-w-0 flex-1 rounded-lg border border-slate-200/70 bg-background px-3 py-2 text-sm text-foreground outline-none placeholder:text-slate-400 focus:border-accent focus:ring-1 focus:ring-accent dark:border-slate-700/70"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors hover:bg-accent-hover"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
