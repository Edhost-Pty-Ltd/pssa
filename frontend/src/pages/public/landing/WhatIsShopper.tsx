import { useState } from "react";
import { motion } from "motion/react";
import { Icon, type IconName } from "../../../components/Icon";
import { SHOPPER_TYPES, WHAT_IS_PSSA } from "./content";
import { EASE } from "./motion";
import { Reveal } from "./ui";

const PRINCIPLES: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "We check everyone who applies", text: "Identity, address, the bank account customers pay into and every social media or chat channel they trade on." },
  { icon: "book", title: "We train them", text: "Applicants work through our tutorials on honest advertising, pricing, payments and delivery, then pass a conduct assessment (80% pass mark)." },
  { icon: "eye", title: "We keep watching", text: "Every member has a live status page. If they break the rules, we investigate, and we can suspend or remove them." },
  { icon: "people", title: "We don't sell, and approval can't be bought", text: "You buy directly from the member, so PSSA doesn't guarantee the order. No fee or sponsor can buy a member's approval." },
];

export function WhatIsShopper() {
  return (
    <section id="about" className="relative overflow-hidden bg-gradient-to-b from-soft via-white to-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1] text-navy">
            {WHAT_IS_PSSA.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl font-semibold leading-relaxed text-navy">{WHAT_IS_PSSA.intro}</p>
        </div>

        <ol className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2">
          {WHAT_IS_PSSA.points.map((p, i) => (
            <li key={p.title} className="flex gap-4 rounded-3xl border border-line bg-white p-6 shadow-sm">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy font-display text-lg font-semibold text-green">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold leading-snug text-navy">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/70">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <ShopperTypes />

        <div className="mx-auto mt-20 max-w-4xl text-center">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.02] text-navy">
            What PSSA does: <span className="italic text-green-dark">we regulate our members.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">
            PSSA is a membership association for personal shoppers and runners. Anyone who wants to join applies to
            us, is trained on our code of conduct and has to pass our checks before they appear on the register. After
            that, we keep holding them to the same standard. That way, trusting your shopper is a decision you can make with
            evidence, not hope.
          </p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[28px] border border-sand-dark/60 bg-sand-dark/60 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="group relative bg-white p-8 transition-colors duration-500 hover:bg-navy">
              <span className="font-display text-sm font-semibold text-green-dark transition group-hover:text-green">0{i + 1}</span>
              <span className="mt-8 flex size-12 items-center justify-center rounded-2xl bg-navy text-green transition duration-500 group-hover:bg-green group-hover:text-white">
                <Icon name={p.icon} size={22} />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-navy transition group-hover:text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70 transition group-hover:text-white/70">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ShopperTypes() {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-14 flex flex-col gap-4 lg:h-[520px] lg:flex-row">
      {SHOPPER_TYPES.map((t, i) => {
        const open = i === active;
        return (
          <motion.button
            key={t.tag}
            type="button"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-expanded={open}
            layout
            transition={{ layout: { duration: 0.7, ease: EASE } }}
            className={`group relative h-[420px] overflow-hidden rounded-[28px] text-left lg:h-auto ${open ? "lg:flex-[2.4]" : "lg:flex-1"}`}
          >
            <img src={t.image} alt="" className={`absolute inset-0 h-full w-full object-cover transition duration-[1.2s] ${open ? "scale-100" : "scale-110"}`} loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-navy/5" />
            <div className="relative flex h-full flex-col justify-between p-7 text-white">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-white/25 bg-navy/75 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-green">
                  {t.tag}
                </span>
                <span className="flex size-10 items-center justify-center rounded-full bg-navy/60 text-white">
                  <Icon name={t.icon} size={18} />
                </span>
              </div>
              <div>
                <h3 className="font-display text-3xl font-semibold text-white">{t.title}</h3>
                <motion.p
                  initial={false}
                  animate={{ opacity: open ? 1 : 0, height: open ? "auto" : 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="max-w-md overflow-hidden text-[15px] leading-relaxed text-white/80 max-lg:!h-auto max-lg:!opacity-100"
                >
                  <span className="block pt-3">{t.text}</span>
                </motion.p>
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
