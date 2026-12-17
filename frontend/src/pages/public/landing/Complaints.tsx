import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "motion/react";
import { Icon } from "../../../components/Icon";
import { STAGES } from "./content";
import { GrainOverlay, Reveal, SplitWords } from "./ui";

export function Complaints() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  return (
    <section id="complaints" className="relative overflow-hidden bg-gradient-to-b from-navy via-navy-2 to-navy py-16 text-white sm:py-20">
      <GrainOverlay />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1] text-white">
            <SplitWords text="If something goes wrong," /> <span className="italic text-green"><SplitWords text="you're not alone." delay={0.2} /></span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
            Raising a concern is free. We review the evidence, give the member a chance to respond and give both sides
            reasons and an appeal route. PSSA can't guarantee repayment or replace the police, courts or consumer bodies.
            What we can do is hold members to the standard they signed up for.
          </p>
        </div>

        <div className="relative mt-16">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/15 lg:block" />
          <motion.div aria-hidden="true" className="absolute left-0 right-0 top-[27px] hidden h-px origin-left bg-gradient-to-r from-green to-white/60 lg:block" style={{ scaleX: progress }} />
          <ol ref={ref} className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {STAGES.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="group">
                <span className="relative z-10 flex size-14 items-center justify-center rounded-full border border-white/25 bg-navy font-display text-xl font-semibold text-white shadow-sm transition duration-500 group-hover:bg-green group-hover:text-white">
                  {i + 1}
                </span>
                <div className="mt-6 rounded-3xl border border-white/10 bg-white p-6 transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_50px_-24px_rgba(11,32,55,0.35)]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-green-dark">{s.label}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink/65">{s.time}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="text-sm italic text-white/55">Proposed service targets, pending board adoption.</p>
          <Link to="/concern" className="inline-flex items-center gap-2 rounded-full bg-green px-6 py-3.5 font-semibold text-white transition hover:bg-green-dark">
            <Icon name="flag" size={17} /> Raise a concern
          </Link>
        </div>
      </div>
    </section>
  );
}
