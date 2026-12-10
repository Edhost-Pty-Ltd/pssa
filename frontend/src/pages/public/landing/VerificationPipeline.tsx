import { useState } from "react";
import { Icon } from "../../../components/Icon";
import { CheckIllustration } from "./CheckIllustrations";
import { CHECKS, IMG } from "./content";

const PROMISES = [
  "We never ask for passwords, PINs or one-time codes",
  "No reviewer approves their own application",
  "Adverse decisions come with reasons and an appeal route",
];

const num = (i: number) => String(i + 1).padStart(2, "0");

export function VerificationPipeline() {
  return (
    <section id="verification" className="relative overflow-hidden bg-navy py-16 sm:py-20">
      <img src={IMG.officer} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div aria-hidden="true" className="absolute inset-0 bg-navy/85" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1] text-white">
            We do the homework, <span className="italic text-green">so you don't have to.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
            You shouldn't need to be a detective to buy a handbag. Before anyone appears on our register, a trained
            verification officer works through seven checks, and a second reviewer signs off.
          </p>
        </div>

        <Stepper />

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {PROMISES.map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85"
            >
              <span className="text-green">
                <Icon name="lock" size={14} />
              </span>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// One check at a time: click a number (or Next check) to see its illustration.
function Stepper() {
  const [active, setActive] = useState(0);
  const c = CHECKS[active];
  const last = CHECKS.length - 1;
  const edge = 100 / (CHECKS.length * 2);

  return (
    <div className="mt-16">
      <div className="relative">
        <div aria-hidden="true" className="absolute top-[27px] h-px bg-white/20" style={{ left: `${edge}%`, right: `${edge}%` }} />
        <div
          aria-hidden="true"
          className="absolute top-[27px] h-px bg-green transition-all duration-500"
          style={{ left: `${edge}%`, width: `${(active / last) * (100 - edge * 2)}%` }}
        />
        <ol className="relative grid grid-cols-7 gap-2">
          {CHECKS.map((s, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <li key={s.title} className="flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={on ? "step" : undefined}
                  aria-label={`Check ${i + 1}: ${s.title}`}
                  className={`relative z-10 flex size-12 items-center justify-center rounded-full border font-display text-lg font-semibold transition sm:size-14 sm:text-xl ${
                    on
                      ? "border-white bg-white text-navy"
                      : done
                        ? "border-green bg-green text-white"
                        : "border-white/25 bg-navy text-white hover:border-green"
                  }`}
                >
                  {done ? <Icon name="check" size={20} /> : i + 1}
                </button>
                <span className={`mt-3 hidden text-sm font-semibold md:block ${on ? "text-white" : "text-white/60"}`}>{s.title}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-10 grid items-center gap-10 rounded-[32px] border border-line bg-white p-6 shadow-[0_30px_60px_-30px_rgba(11,32,55,0.25)] sm:p-10 lg:grid-cols-2">
        <div className="mx-auto w-full max-w-[460px]">
          <CheckIllustration index={active} />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-dark">
            Check {num(active)} of {num(last)}
          </p>
          <h3 className="mt-2 font-display text-4xl font-semibold text-navy">{c.title}</h3>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/70">{c.text}</p>
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => setActive((a) => Math.max(0, a - 1))}
              disabled={active === 0}
              className="rounded-full border border-navy/15 px-5 py-3 font-semibold text-navy transition hover:border-navy disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setActive((a) => Math.min(last, a + 1))}
              disabled={active === last}
              className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 font-semibold text-white transition hover:bg-green-dark disabled:opacity-40"
            >
              Next check <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
