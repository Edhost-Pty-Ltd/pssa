// Turns a member's contact details and trading channels into safe, clickable links.

const PROFILE_URL: Record<string, (handle: string) => string> = {
  instagram: (h) => `https://www.instagram.com/${h}`,
  tiktok: (h) => `https://www.tiktok.com/@${h}`,
  facebook: (h) => `https://www.facebook.com/${h}`,
  x: (h) => `https://x.com/${h}`,
  twitter: (h) => `https://x.com/${h}`,
  linkedin: (h) => `https://www.linkedin.com/in/${h}`,
};

// A channel is stored as a full URL ("https://www.tiktok.com/@name") or just a handle ("name" / "@name").
export function channelUrl(kind: string, value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  if (/^https?:\/\//i.test(v)) return v;
  if (/^www\./i.test(v)) return `https://${v}`;
  const k = kind.toLowerCase();
  if (k === "whatsapp") {
    const digits = v.replace(/\D/g, "");
    return digits ? `https://wa.me/${digits.replace(/^0/, "27")}` : null;
  }
  const build = PROFILE_URL[k];
  if (!build) return null;
  const handle = v.replace(/^@/, "").split(/[/?#\s]/)[0];
  return handle ? build(encodeURIComponent(handle)) : null;
}

export function mailtoUrl(email: string | null | undefined) {
  return email ? `mailto:${email}` : null;
}

export function telUrl(phone: string | null | undefined) {
  const cleaned = (phone ?? "").replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : null;
}
