import { SiteFooter } from "../../components/site/SiteFooter";
import { SiteHeader } from "../../components/site/SiteHeader";
import { Audiences } from "./landing/Audiences";
import { CheckBeforeYouPay } from "./landing/CheckBeforeYouPay";
import { Complaints } from "./landing/Complaints";
import { Faq } from "./landing/Faq";
import { FinalCta } from "./landing/FinalCta";
import { Gates } from "./landing/Gates";
import { Hero } from "./landing/Hero";
import { Standards } from "./landing/Standards";
import { TrustGap } from "./landing/TrustGap";
import { useSmoothScroll } from "./landing/motion";
import { VerificationPipeline } from "./landing/VerificationPipeline";
import { WhatIsShopper } from "./landing/WhatIsShopper";

export default function Landing() {
  useSmoothScroll();

  return (
    <div className="landing font-body text-ink">
      <SiteHeader transparent />
      <main>
        <Hero />
        {/* The sections follow the header order (About, Membership, Buy safely,
            Standards, Raise a concern) and alternate white / navy backgrounds. */}
        {/* About */}
        <WhatIsShopper />
        <VerificationPipeline />
        {/* Membership */}
        <Audiences />
        <Gates />
        {/* Buy safely */}
        <CheckBeforeYouPay />
        <TrustGap />
        {/* Standards */}
        <Standards />
        {/* Raise a concern */}
        <Complaints />
        {/* Questions, answered */}
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}

