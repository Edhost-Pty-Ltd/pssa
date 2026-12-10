import { motion } from "motion/react";
import type { RegisterPage } from "../../api/register";
import { Icon } from "../../components/Icon";

// ─── A clear yes / no answer at the top of the search results ───────────────────────────
export function Verdict({ q, data }: { q: string; data: RegisterPage }) {
  const active = data.items.filter((m) => m.status === "active");
  let tone: "yes" | "no" | "check";
  let title: string;
  let text: string;

  if (active.length === 1 && data.total === 1) {
    tone = "yes";
    title = `${active[0].name} is an active PSSA member`;
    text = "You can go ahead. Make sure the name and certificate number match what they sent you, and ask for a written order before you pay.";
  } else if (active.length > 0) {
    tone = "check";
    title = `${data.total} people match "${q}"`;
    text = "Ask for their certificate number and check it matches one of the members below before you pay.";
  } else if (data.total > 0) {
    tone = "no";
    title = "Not a current PSSA member";
    text = "We found this name, but they are not an active member right now. Don't pay on the strength of a PSSA badge or certificate.";
  } else {
    tone = "no";
    title = q ? `"${q}" is not on the register` : "Nobody matches that search";
    text = "If someone says they are a PSSA member and they aren't listed here, they are not a member. Don't pay them on the strength of a PSSA badge.";
  }

  const styles = {
    yes: { box: "border-green/40 bg-green-soft", icon: "bg-green text-white", name: "check" as const, title: "text-green-dark" },
    check: { box: "border-[#e7c27a] bg-[#fdf6e7]", icon: "bg-[#c8963e] text-white", name: "warning" as const, title: "text-[#8a5a12]" },
    no: { box: "border-[#e5a59f] bg-[#fdeeec]", icon: "bg-[#be3c32] text-white", name: "close" as const, title: "text-[#9b2c24]" },
  }[tone];

  return (
    <motion.div
      key={`${q}-${tone}`}
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-6 flex items-start gap-4 rounded-3xl border p-6 ${styles.box}`}
      role="status"
    >
      <motion.span
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 16, delay: 0.15 }}
        className={`flex size-14 shrink-0 items-center justify-center rounded-full ${styles.icon}`}
      >
        <Icon name={styles.name} size={28} />
      </motion.span>
      <div>
        <p className={`font-display text-2xl font-semibold ${styles.title}`}>{title}</p>
        <p className="mt-1 text-ink/75">{text}</p>
      </div>
    </motion.div>
  );
}

// ─── Small drawings for the three "check before you pay" steps ──────────────────────────────────
const C = { navy: "#0b2037", green: "#18a269", soft: "#eef3f6", line: "#c8d3dc", white: "#ffffff" };
const FONT = "DM Sans, ui-sans-serif, system-ui, sans-serif";

export function StepArt({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 200 120" className="mx-auto h-auto w-full max-w-[220px]" aria-hidden="true">
      <rect width="200" height="120" rx="18" fill={C.soft} />
      {index === 0 && (
        <g>
          <rect x="28" y="22" width="124" height="30" rx="12" fill={C.green} />
          <text x="40" y="42" fill={C.white} fontFamily={FONT} fontSize="11" fontWeight="600">What's your name?</text>
          <rect x="62" y="62" width="112" height="38" rx="12" fill={C.white} stroke={C.line} />
          <text x="74" y="78" fill={C.navy} fontFamily={FONT} fontSize="10" fontWeight="600">Thandi M</text>
          <text x="74" y="92" fill={C.navy} fontFamily="ui-monospace, monospace" fontSize="8.5">PSSA-2026-000123</text>
        </g>
      )}
      {index === 1 && (
        <g>
          <rect x="22" y="40" width="156" height="34" rx="10" fill={C.white} stroke={C.line} />
          <text x="34" y="61" fill={C.navy} fontFamily={FONT} fontSize="11">Thandi M</text>
          <rect x="88" y="50" width="1.5" height="14" fill={C.navy}>
            <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
          </rect>
          <circle cx="150" cy="72" r="16" fill="none" stroke={C.green} strokeWidth="5" />
          <path d="M161 84 l14 14" stroke={C.green} strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
      {index === 2 && (
        <g>
          <rect x="30" y="22" width="140" height="78" rx="12" fill={C.white} stroke={C.line} />
          <circle cx="56" cy="48" r="13" fill={C.soft} stroke={C.line} />
          <rect x="78" y="40" width="64" height="7" rx="3.5" fill={C.line} />
          <rect x="78" y="52" width="44" height="6" rx="3" fill={C.line} />
          <rect x="44" y="72" width="98" height="18" rx="9" fill="#eaf8f1" />
          <circle cx="56" cy="81" r="4" fill={C.green} />
          <text x="65" y="85" fill="#08764c" fontFamily={FONT} fontSize="10" fontWeight="700">Active member</text>
          <circle cx="160" cy="28" r="14" fill={C.green} />
          <path d="M153 28 l5 5 l9 -10" stroke={C.white} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}
