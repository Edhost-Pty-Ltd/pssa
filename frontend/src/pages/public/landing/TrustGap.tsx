import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "../../../components/Icon";
import { TRUST_GAP } from "./content";
import { EASE } from "./motion";
import { GrainOverlay, SplitWords } from "./ui";

type Mode = "with" | "without";

type Message = { from: "them" | "you" | "note"; text: string };

// Made-up conversations for illustration. Names, numbers and links are not real.
const CHATS: Record<Mode, Message[]> = {
  with: [
    { from: "you", text: "Hi! I got your details on Instagram. How much are those white sneakers in a size 7?" },
    { from: "them", text: "Hi Lerato 😊 They're R2,400, including delivery to Joburg." },
    { from: "you", text: "Nice! Before I pay, are you verified?" },
    { from: "them", text: "Yes, I'm a PSSA member. You can check my live page here: pssa.site/verify/PSSA-2026-XXXXXX" },
    { from: "you", text: "Checking now… it says Active ✅" },
    { from: "them", text: "Great! I've sent you a written order with the size, price, delivery date and refund terms." },
    { from: "you", text: "Got it, looks good. Which account do I pay into?" },
    { from: "them", text: "The one on my PSSA page. It's in my own name, Thandi M. Please use your name as the reference." },
    { from: "you", text: "Paid! 🙌" },
    { from: "them", text: "Thank you! They'll be with you in 3–5 working days. I'll send tracking once they ship." },
    { from: "note", text: "3 days later" },
    { from: "them", text: "They're on the way 📦 Here's your tracking number." },
    { from: "you", text: "Received them today. Perfect fit, thank you!" },
  ],
  without: [
    { from: "you", text: "Hi! I got your details on TikTok. How much are those white sneakers in a size 7?" },
    { from: "them", text: "Hey love! R2,400. Full deposit upfront please 🙏" },
    { from: "you", text: "Are you legit? Do you have proof?" },
    { from: "them", text: "Here's my certificate 📸 [screenshot]" },
    { from: "you", text: "Is there somewhere I can check it?" },
    { from: "them", text: "No need babe, it's real 😅" },
    { from: "you", text: "Can you send me the terms in writing?" },
    { from: "them", text: "🎤 Voice note (0:42)" },
    { from: "you", text: "Okay… which account do I pay into?" },
    { from: "them", text: "Pay into my cousin's account, mine is giving issues" },
    { from: "them", text: "Price goes up tomorrow, hurry!" },
    { from: "note", text: "3 weeks later" },
    { from: "you", text: "Hi, it's been 3 weeks. Where are my sneakers?" },
    { from: "note", text: "Seen · no reply" },
  ],
};

const INTRO: Record<Mode, string> = {
  with: "With a verified PSSA member, you get proof you can check yourself before you pay.",
  without: "With an unverified shopper, you pay a stranger and hope for the best.",
};

const MODES: { id: Mode; label: string }[] = [
  { id: "with", label: "PSSA member" },
  { id: "without", label: "Unverified shopper" },
];

export function TrustGap() {
  const [mode, setMode] = useState<Mode>("with");
  const withPssa = mode === "with";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy via-navy-2 to-navy py-16 text-white sm:py-20">
      <GrainOverlay />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 size-[700px] -translate-x-1/2 rounded-full [mask-image:radial-gradient(closest-side,black,transparent)]"
        animate={{ backgroundColor: withPssa ? "rgba(24,162,105,0.16)" : "rgba(190,60,50,0.14)" }}
        transition={{ duration: 0.8 }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1] text-white">
            <SplitWords text="Trust shouldn't be" /> <span className="italic text-green"><SplitWords text="a gamble." /></span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
            Same sneakers. Same price. Two very different conversations. Switch between them to see what changes when your
            shopper is a verified PSSA member.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          {/* Left: what the customer gets */}
          <div>
            <AnimatePresence mode="wait">
              <motion.p
                key={mode}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className={`font-display text-2xl font-semibold leading-snug ${withPssa ? "text-green" : "text-[#ff8f84]"}`}
              >
                {INTRO[mode]}
              </motion.p>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.ul
                key={mode}
                initial="hidden"
                animate="show"
                exit="exit"
                variants={{ show: { transition: { staggerChildren: 0.08 } } }}
                className="mt-8 grid gap-4 sm:grid-cols-2"
              >
                {TRUST_GAP[mode].map((item) => (
                  <motion.li
                    key={item.title}
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                      exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
                    }}
                    className={`rounded-3xl border p-6 ${withPssa ? "border-green/30 bg-green/[0.08]" : "border-white/10 bg-white/[0.04]"}`}
                  >
                    <span className={`flex size-10 items-center justify-center rounded-full ${withPssa ? "bg-green text-white" : "bg-[#be3c32]/20 text-[#ff8f84]"}`}>
                      <Icon name={withPssa ? "check" : "close"} size={18} />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{item.text}</p>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          {/* Right: switch + chat */}
          <div className="mx-auto w-full max-w-[380px]">
            <div role="radiogroup" aria-label="Compare" className="relative flex w-full rounded-full border border-white/15 bg-white/10 p-1.5">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={mode === m.id}
                  onClick={() => setMode(m.id)}
                  className={`relative z-10 flex-1 rounded-full px-4 py-3 text-sm font-semibold transition-colors ${
                    mode === m.id ? (m.id === "with" ? "text-white" : "text-navy") : "text-white/70 hover:text-white"
                  }`}
                >
                  {mode === m.id && (
                    <motion.span
                      layoutId="gap-pill"
                      className={`absolute inset-0 -z-10 rounded-full ${m.id === "with" ? "bg-green" : "bg-white"}`}
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    />
                  )}
                  {m.label}
                </button>
              ))}
            </div>

            <Phone mode={mode} />
            <p className="mt-4 text-center text-xs text-white/40">Illustrative conversation. Scroll inside the phone to read it all.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Phone({ mode }: { mode: Mode }) {
  const withPssa = mode === "with";
  return (
    <div className="mt-6 rounded-[44px] border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.02] p-3 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)]">
      <div className="overflow-hidden rounded-[34px] bg-white text-navy">
        <div className="flex items-center gap-3 border-b border-line bg-soft px-5 py-4">
          <span
            className={`flex size-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
              withPssa ? "bg-green text-white" : "bg-navy/10 text-navy"
            }`}
          >
            {withPssa ? "TM" : "?"}
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold">{withPssa ? "Thandi M · Personal shopper" : "Sneaker plug 👟"}</p>
            <p className={`flex items-center gap-1 text-[11px] ${withPssa ? "text-green-dark" : "text-muted"}`}>
              {withPssa ? (
                <>
                  <Icon name="check" size={11} /> Active PSSA member
                </>
              ) : (
                "Status unknown"
              )}
            </p>
          </div>
          <span className="rounded-full bg-navy px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">ChitChat</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex h-[440px] flex-col gap-2.5 overflow-y-auto overscroll-contain bg-[#eef3f6] p-4"
          >
            {CHATS[mode].map((c, i) =>
              c.from === "note" ? (
                <p key={i} className="my-1 self-center rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-muted">
                  {c.text}
                </p>
              ) : (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i, 4) * 0.12, duration: 0.35, ease: EASE }}
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug shadow-sm ${
                    c.from === "you" ? "self-end rounded-br-md bg-green text-white" : "self-start rounded-bl-md bg-white text-navy"
                  }`}
                >
                  {c.text}
                </motion.div>
              ),
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
