import type { ReactNode } from "react";

// Simple, made-up illustrations for the "What we check" steps.
// None of these show a real document, bank or social media brand.

const C = {
  noir: "#0b2037",
  navy: "#0b2037",
  gold: "#18a269",
  goldLight: "#9fdcc0",
  cream: "#f4f7f8",
  sand: "#eef3f6",
  sandDark: "#c8d3dc",
  green: "#18a269",
  greenSoft: "#eaf8f1",
  muted: "#647386",
  white: "#ffffff",
};

const FONT = "DM Sans, ui-sans-serif, system-ui, sans-serif";

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={label} className="h-auto w-full">
      <rect x="0" y="0" width="320" height="180" rx="22" fill={C.sand} />
      {children}
    </svg>
  );
}

function Tick({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={C.green} />
      <path d={`M${x - r * 0.42} ${y} l${r * 0.3} ${r * 0.32} l${r * 0.55} ${-r * 0.62}`} stroke={C.white} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Lines({ x, y, widths, gap = 11, color = C.sandDark }: { x: number; y: number; widths: number[]; gap?: number; color?: string }) {
  return (
    <g>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height="5" rx="2.5" fill={color} />
      ))}
    </g>
  );
}

function IdentityArt() {
  return (
    <Frame label="Illustration of an identity card">
      <rect x="58" y="32" width="204" height="122" rx="14" fill={C.white} stroke={C.sandDark} />
      <rect x="58" y="32" width="204" height="26" rx="14" fill={C.navy} />
      <rect x="58" y="46" width="204" height="12" fill={C.navy} />
      <text x="72" y="49" fill={C.goldLight} fontFamily={FONT} fontSize="9" fontWeight="700" letterSpacing="1.5">IDENTITY CARD</text>
      <rect x="72" y="70" width="52" height="64" rx="8" fill={C.cream} stroke={C.sandDark} />
      <circle cx="98" cy="92" r="11" fill={C.sandDark} />
      <path d="M80 128 q18 -22 36 0" fill={C.sandDark} />
      <Lines x={136} y={74} widths={[96, 70, 84, 52]} gap={14} />
      <text x="136" y="140" fill={C.muted} fontFamily={FONT} fontSize="8" letterSpacing="1">SAMPLE</text>
      <Tick x={258} y={150} r={14} />
    </Frame>
  );
}

function AddressArt() {
  return (
    <Frame label="Illustration of a proof of address letter">
      <rect x="92" y="20" width="136" height="146" rx="10" fill={C.white} stroke={C.sandDark} />
      <path d="M112 54 l16 -14 l16 14 v16 h-32 z" fill={C.cream} stroke={C.gold} strokeWidth="2" strokeLinejoin="round" />
      <rect x="124" y="58" width="8" height="12" fill={C.gold} />
      <Lines x={154} y={44} widths={[56, 40]} gap={11} />
      <Lines x={110} y={88} widths={[100, 86, 96, 64]} gap={12} />
      <g transform="rotate(-10 190 146)">
        <rect x="150" y="132" width="78" height="26" rx="6" fill="none" stroke={C.green} strokeWidth="2" />
        <text x="189" y="149" textAnchor="middle" fill={C.green} fontFamily={FONT} fontSize="9" fontWeight="700" letterSpacing="0.5">LAST 3 MONTHS</text>
      </g>
    </Frame>
  );
}

function AccountArt() {
  return (
    <Frame label="Illustration of a bank account confirmation letter">
      <rect x="40" y="26" width="160" height="132" rx="10" fill={C.white} stroke={C.sandDark} />
      <path d="M60 58 h36 l-18 -12 z" fill={C.navy} />
      <rect x="62" y="60" width="4" height="14" fill={C.navy} />
      <rect x="76" y="60" width="4" height="14" fill={C.navy} />
      <rect x="90" y="60" width="4" height="14" fill={C.navy} />
      <rect x="58" y="76" width="40" height="4" fill={C.navy} />
      <text x="108" y="64" fill={C.navy} fontFamily={FONT} fontSize="9" fontWeight="700">Account</text>
      <text x="108" y="76" fill={C.navy} fontFamily={FONT} fontSize="9" fontWeight="700">confirmation</text>
      <Lines x={58} y={96} widths={[124, 104]} gap={12} />
      <text x="58" y="140" fill={C.muted} fontFamily={FONT} fontSize="10" letterSpacing="1.5">•••• •••• 0000</text>
      <rect x="214" y="58" width="76" height="66" rx="12" fill={C.white} stroke={C.sandDark} />
      <text x="252" y="80" textAnchor="middle" fill={C.muted} fontFamily={FONT} fontSize="8">Name matches</text>
      <text x="252" y="91" textAnchor="middle" fill={C.muted} fontFamily={FONT} fontSize="8">applicant</text>
      <Tick x={252} y={108} r={10} />
      <path d="M200 92 h14" stroke={C.gold} strokeWidth="2" strokeDasharray="3 3" />
    </Frame>
  );
}

function ChannelRow({ y, icon, label }: { y: number; icon: ReactNode; label: string }) {
  return (
    <g>
      <rect x="120" y={y} width="104" height="28" rx="8" fill={C.cream} />
      <g transform={`translate(128 ${y + 6})`}>{icon}</g>
      <text x="152" y={y + 18} fill={C.navy} fontFamily={FONT} fontSize="9" fontWeight="600">{label}</text>
      <Tick x={212} y={y + 14} r={7} />
    </g>
  );
}

function ChannelsArt() {
  const stroke = { stroke: C.gold, strokeWidth: 1.8, fill: "none" } as const;
  return (
    <Frame label="Illustration of a phone with verified social media, chat and web channels">
      <rect x="108" y="14" width="128" height="166" rx="20" fill={C.noir} />
      <rect x="114" y="22" width="116" height="158" rx="15" fill={C.white} />
      <rect x="152" y="27" width="40" height="5" rx="2.5" fill={C.sandDark} />
      <ChannelRow y={44} label="Social page" icon={<g {...stroke}><rect x="1" y="1" width="14" height="14" rx="4" /><circle cx="8" cy="8" r="3.5" /></g>} />
      <ChannelRow y={80} label="Chat line" icon={<g {...stroke}><path d="M2 3 h12 v8 h-7 l-4 3 v-3 h-1 z" strokeLinejoin="round" /></g>} />
      <ChannelRow y={116} label="Website" icon={<g {...stroke}><circle cx="8" cy="8" r="7" /><path d="M1 8 h14 M8 1 c-4 4 -4 10 0 14 M8 1 c4 4 4 10 0 14" /></g>} />
      <circle cx="60" cy="64" r="20" fill={C.white} stroke={C.sandDark} />
      <path d="M52 64 l6 6 l11 -12" stroke={C.green} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="60" y="104" textAnchor="middle" fill={C.navy} fontFamily={FONT} fontSize="9" fontWeight="700">Owner</text>
      <text x="60" y="116" textAnchor="middle" fill={C.navy} fontFamily={FONT} fontSize="9" fontWeight="700">confirmed</text>
    </Frame>
  );
}

function AssessmentArt() {
  const rows = [true, true, false, true];
  return (
    <Frame label="Illustration of a conduct assessment with a pass mark of 80 percent">
      <rect x="44" y="22" width="150" height="138" rx="10" fill={C.white} stroke={C.sandDark} />
      <text x="60" y="44" fill={C.navy} fontFamily={FONT} fontSize="10" fontWeight="700">Conduct assessment</text>
      {rows.map((ok, i) => (
        <g key={i}>
          <rect x="60" y={58 + i * 24} width="12" height="12" rx="3" fill={ok ? C.green : C.white} stroke={ok ? C.green : C.sandDark} />
          {ok && <path d={`M63 ${64 + i * 24} l2.5 2.5 l4 -5`} stroke={C.white} strokeWidth="1.8" fill="none" strokeLinecap="round" />}
          <rect x="80" y={61 + i * 24} width={[92, 76, 84, 64][i]} height="5" rx="2.5" fill={C.sandDark} />
        </g>
      ))}
      <circle cx="250" cy="90" r="40" fill={C.white} />
      <circle cx="250" cy="90" r="32" fill="none" stroke={C.sandDark} strokeWidth="7" />
      <circle cx="250" cy="90" r="32" fill="none" stroke={C.gold} strokeWidth="7" strokeDasharray={`${2 * Math.PI * 32 * 0.8} 999`} transform="rotate(-90 250 90)" strokeLinecap="round" />
      <text x="250" y="94" textAnchor="middle" fill={C.navy} fontFamily={FONT} fontSize="15" fontWeight="700">80%</text>
      <text x="250" y="146" textAnchor="middle" fill={C.muted} fontFamily={FONT} fontSize="9">Pass mark</text>
    </Frame>
  );
}

function Reviewer({ x, label }: { x: number; label: string }) {
  return (
    <g>
      <rect x={x - 46} y="36" width="92" height="108" rx="14" fill={C.white} stroke={C.sandDark} />
      <circle cx={x} cy="68" r="16" fill={C.cream} stroke={C.sandDark} />
      <circle cx={x} cy="64" r="6" fill={C.sandDark} />
      <path d={`M${x - 10} 78 q10 -10 20 0`} fill={C.sandDark} />
      <text x={x} y="104" textAnchor="middle" fill={C.navy} fontFamily={FONT} fontSize="9" fontWeight="700">{label}</text>
      <Tick x={x} y={126} r={9} />
    </g>
  );
}

function TwoPersonArt() {
  return (
    <Frame label="Illustration of two separate reviewers both approving an application">
      <Reviewer x={90} label="Reviewer 1" />
      <Reviewer x={230} label="Reviewer 2" />
      <path d="M136 90 h48" stroke={C.gold} strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="160" cy="90" r="12" fill={C.gold} />
      <text x="160" y="94" textAnchor="middle" fill={C.white} fontFamily={FONT} fontSize="11" fontWeight="700">+</text>
    </Frame>
  );
}

function CertificateArt() {
  return (
    <Frame label="Illustration of a live PSSA certificate showing an active status">
      <rect x="44" y="20" width="232" height="140" rx="12" fill={C.white} stroke={C.gold} strokeWidth="2" />
      <rect x="52" y="28" width="216" height="124" rx="8" fill="none" stroke={C.goldLight} />
      <text x="68" y="52" fill={C.navy} fontFamily="Georgia, serif" fontSize="16" fontWeight="700">PSSA<tspan fill={C.green}>.</tspan></text>
      <text x="68" y="68" fill={C.muted} fontFamily={FONT} fontSize="7.5" letterSpacing="1.2">CERTIFICATE OF MEMBERSHIP</text>
      <text x="68" y="96" fill={C.navy} fontFamily="ui-monospace, monospace" fontSize="10" fontWeight="600">PSSA-2026-XXXXXX</text>
      <Lines x={68} y={108} widths={[96, 72]} gap={11} />
      <rect x="68" y="132" width="54" height="14" rx="7" fill={C.greenSoft} />
      <circle cx="77" cy="139" r="3" fill={C.green} />
      <text x="84" y="142" fill={C.green} fontFamily={FONT} fontSize="8" fontWeight="700">Active</text>
      <circle cx="226" cy="96" r="26" fill={C.gold} />
      <circle cx="226" cy="96" r="19" fill="none" stroke={C.white} strokeDasharray="2 3" />
      <path d="M217 96 l6 6 l11 -12" stroke={C.white} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M212 118 l-6 22 l10 -5 l6 8 l4 -21 M240 118 l6 22 l-10 -5 l-6 8 l-4 -21" fill={C.goldLight} />
    </Frame>
  );
}

const ARTS = [IdentityArt, AddressArt, AccountArt, ChannelsArt, AssessmentArt, TwoPersonArt, CertificateArt];

export function CheckIllustration({ index }: { index: number }) {
  const Art = ARTS[index];
  return Art ? <Art /> : null;
}
