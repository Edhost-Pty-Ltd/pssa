import { channelUrl } from "../../lib/links";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { initials, searchRegister, type RegisterMember, type RegisterPage } from "../../api/register";
import { Icon } from "../../components/Icon";
import { SiteFooter } from "../../components/site/SiteFooter";
import { SiteHeader } from "../../components/site/SiteHeader";
import { PUBLIC_MEMBER_STATUS, Status } from "../../components/ui";
import { errorMessage } from "../../lib/api";
import { StepArt, Verdict } from "./RegisterExtras";

const PAGE_SIZE = 10;

type Result = { key: string; data: RegisterPage } | { key: string; error: string };

const CHANNEL_LABELS: Record<string, string> = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" };
const formatDate = (value: string) => new Date(value).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });

export default function Register() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const scope = params.get("scope") ?? "";
  const city = params.get("city") ?? "";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const key = `${q}|${scope}|${city}|${page}`;
  // Only look members up once someone has searched. We never list everyone.
  const searched = Boolean(q || scope || city);

  const [result, setResult] = useState<Result | null>(null);
  const [attempt, setAttempt] = useState(0);
  const loading = searched && result?.key !== key;

  useEffect(() => {
    if (!searched) return;
    const controller = new AbortController();
    searchRegister(q, { scope, city, page, pageSize: PAGE_SIZE, signal: controller.signal })
      .then((data) => setResult({ key, data }))
      .catch((err) => {
        if ((err as Error).name !== "AbortError") setResult({ key, error: errorMessage(err) });
      });
    return () => controller.abort();
  }, [q, scope, city, page, key, attempt, searched]);

  const goTo = (next: { q?: string; scope?: string; city?: string; page?: number }) => {
    const nextQ = next.q ?? q;
    const nextScope = next.scope ?? scope;
    const nextCity = next.city ?? city;
    const nextPage = next.page ?? 1;
    const search: Record<string, string> = {};
    if (nextQ) search.q = nextQ;
    if (nextScope) search.scope = nextScope;
    if (nextCity) search.city = nextCity;
    if (nextPage > 1) search.page = String(nextPage);
    setParams(search);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="landing font-body">
      <SiteHeader />
      <main className="bg-soft">
        <section className="bg-navy text-white">
          <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-green">Public member register</p>
            <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">Check a member's current status</h1>
            <p className="mt-3 max-w-2xl text-lg text-white/75">
              Search the live register before you pay. Use the person's name, their trading name or the certificate number
              they shared with you.
            </p>
            <SearchForm
              key={`${q}|${scope}|${city}`}
              initialQ={q}
              initialScope={scope}
              initialCity={city}
              onSearch={(values) => goTo({ ...values, page: 1 })}
            />
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-10" aria-live="polite">
          {!searched && <BeforeYouSearch />}
          {loading && <Loading />}
          {searched && !loading && result && "error" in result && (
            <div className="flex gap-3 rounded-2xl bg-[var(--amber-soft)] p-6">
              <span className="text-[#9a6700]"><Icon name="warning" /></span>
              <div>
                <p className="font-semibold text-ink">We couldn't load the register</p>
                <p className="mt-1 text-muted">
                  {result.error} We can't confirm anyone's status right now, so don't rely on a screenshot or an old
                  certificate.
                </p>
                <button type="button" onClick={() => setAttempt((n) => n + 1)} className="mt-3 font-semibold text-green-dark underline">
                  Try again
                </button>
              </div>
            </div>
          )}
          {searched && !loading && result && "data" in result && <Verdict q={q} data={result.data} />}
          {searched && !loading && result && "data" in result && <Results q={q} data={result.data} onPage={(p) => goTo({ page: p })} />}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function SearchForm({
  initialQ,
  initialScope,
  initialCity,
  onSearch,
}: {
  initialQ: string;
  initialScope: string;
  initialCity: string;
  onSearch: (values: { q: string; scope: string; city: string }) => void;
}) {
  const [value, setValue] = useState(initialQ);
  const [scope, setScope] = useState(initialScope);
  const [city, setCity] = useState(initialCity);
  function submit(e: FormEvent) {
    e.preventDefault();
    onSearch({ q: value.trim(), scope: scope.trim(), city: city.trim() });
  }
  return (
    <form onSubmit={submit} role="search" className="mt-8 space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="register-q" className="sr-only">
          Name, trading name or certificate number
        </label>
        <div className="flex flex-1 items-center gap-3 rounded-xl bg-white px-4 text-ink focus-within:ring-2 focus-within:ring-green">
          <span className="text-muted"><Icon name="search" /></span>
          <input
            id="register-q"
            type="search"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. Lerato or PSSA-2026-004821"
            maxLength={100}
            className="w-full bg-transparent py-3.5 text-base outline-none"
          />
        </div>
        <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-green px-6 py-3.5 font-semibold text-white transition hover:bg-green-dark">
          Search register <Icon name="arrow" size={18} />
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          type="text"
          value={scope}
          onChange={(e) => setScope(e.target.value)}
          placeholder="Search by category (e.g. Clothing, Homeware)"
          aria-label="Search by category"
          maxLength={80}
          className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/55 focus:border-green focus:bg-white/15 focus:outline-none"
        />
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search by city (e.g. Johannesburg, Cape Town)"
          aria-label="Search by city"
          maxLength={80}
          className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/55 focus:border-green focus:bg-white/15 focus:outline-none"
        />
      </div>
    </form>
  );
}

function Results({ q, data, onPage }: { q: string; data: RegisterPage; onPage: (page: number) => void }) {
  const pages = Math.max(1, Math.ceil(data.total / data.pageSize));

  // The red answer box above already says nobody matched, so keep this short.
  if (data.items.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-white p-6 text-center">
        <p className="text-muted">Check the spelling, or try their certificate number instead.</p>
        {q && (
          <Link to="/concern" className="mt-3 inline-flex items-center gap-2 font-semibold text-green-dark">
            <Icon name="flag" size={16} /> Report someone falsely claiming to be a member
          </Link>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl font-semibold text-navy">
            {data.total} {data.total === 1 ? "member" : "members"}
            {q ? ` matching "${q}"` : " on the register"}
          </h2>
          <p className="text-sm text-muted">Live status, checked just now.</p>
        </div>
        {pages > 1 && (
          <p className="text-sm text-muted">
            Page {data.page} of {pages}
          </p>
        )}
      </div>

      <ul className="grid gap-4">
        {data.items.map((m) => (
          <MemberCard key={m.id} member={m} />
        ))}
      </ul>

      {pages > 1 && (
        <nav aria-label="Register pages" className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={data.page <= 1}
            onClick={() => onPage(data.page - 1)}
            className="rounded-xl border border-line bg-white px-5 py-3 font-semibold text-navy disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            disabled={data.page >= pages}
            onClick={() => onPage(data.page + 1)}
            className="rounded-xl border border-line bg-white px-5 py-3 font-semibold text-navy disabled:opacity-40"
          >
            Next →
          </button>
        </nav>
      )}

      <p className="mt-8 flex items-start gap-2 text-sm text-muted">
        <Icon name="lock" size={15} /> Only professional details are shown. Never ID numbers, banking details or home addresses.
      </p>
    </>
  );
}

function MemberCard({ member: m }: { member: RegisterMember }) {
  const active = m.status === "active";
  return (
    <li className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-green-soft font-semibold text-green-dark">
          {initials(m.name)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-semibold text-ink">{m.name}</h3>
            <Status of={PUBLIC_MEMBER_STATUS} value={m.status} />
          </div>
          <p className="mt-1 text-sm text-muted">{[m.tradingName, m.scope].filter(Boolean).join(" · ") || "Personal shopper"}</p>

          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            {m.number && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Certificate number</dt>
                <dd className="mt-0.5 font-mono font-semibold text-ink">{m.number}</dd>
              </div>
            )}
            {m.validUntil && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{active ? "Valid until" : "Was valid until"}</dt>
                <dd className="mt-0.5 font-semibold text-ink">{formatDate(m.validUntil)}</dd>
              </div>
            )}
          </dl>

          {active && m.channels.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Verified channels</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {m.channels.map((c) => {
                  const url = channelUrl(c.kind, c.value);
                  const text = `${CHANNEL_LABELS[c.kind] ?? c.kind}: ${c.value.replace(/^https:\/\/(www\.)?/, "")}`;
                  return (
                    <li key={`${c.kind}-${c.value}`}>
                      {/* Opens the member's real social media page in a new tab */}
                      {url ? (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="flex items-center gap-1.5 rounded-full bg-soft px-3 py-1 text-sm text-ink underline-offset-2 transition hover:bg-green-soft hover:text-green-dark hover:underline"
                        >
                          <span className="text-green-dark"><Icon name="check" size={14} /></span>
                          {text}
                        </a>
                      ) : (
                        <span className="flex items-center gap-1.5 rounded-full bg-soft px-3 py-1 text-sm text-ink">
                          <span className="text-green-dark"><Icon name="check" size={14} /></span>
                          {text}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {!active && (
            <p className="mt-4 rounded-xl bg-[var(--amber-soft)] px-4 py-3 text-sm text-ink">
              Not a current PSSA member. Don't pay anyone on the strength of a PSSA badge or certificate for this person.
            </p>
          )}

          {m.number && (
            <Link to={`/verify/${m.number}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green-dark">
              <Icon name="shield" size={16} /> Open the live certificate check
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}

// Shown before anyone searches, in place of a list of members.
function BeforeYouSearch() {
  const steps = [
    { title: "Ask who they are", text: "Ask the shopper or runner for their full name or their PSSA certificate number (it looks like PSSA-2026-000123)." },
    { title: "Search for them here", text: "Type the name or number in the search box above. Only the people you search for are shown." },
    { title: "Look for the green badge", text: "Only pay if their status says Active member. If they don't show up, they are not a PSSA member." },
  ];
  return (
    <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
      <h2 className="text-center font-display text-3xl font-semibold text-navy">Check before you pay, in three steps</h2>
      <ol className="mt-8 grid gap-6 sm:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="text-center">
            <div className="relative">
              <StepArt index={i} />
              <span className="absolute left-2 top-2 flex size-7 items-center justify-center rounded-full bg-navy text-sm font-bold text-green">{i + 1}</span>
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-navy">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Loading() {
  return (
    <ul className="grid gap-4" aria-label="Loading the register">
      {[1, 2, 3].map((i) => (
        <li key={i} className="flex gap-4 rounded-2xl border border-line bg-white p-6">
          <span className="size-12 animate-pulse rounded-full bg-line" />
          <div className="flex-1 space-y-3">
            <div className="h-4 w-48 animate-pulse rounded bg-line" />
            <div className="h-3 w-64 animate-pulse rounded bg-line" />
          </div>
        </li>
      ))}
    </ul>
  );
}
