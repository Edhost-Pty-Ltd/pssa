import { useState } from "react";

// A member's photo, or their initials when there's no photo (or it fails to load).
export function MemberAvatar({ photoUrl, name, initials, size = 48 }: { photoUrl?: string | null; name: string; initials: string; size?: number }) {
  const [broken, setBroken] = useState(false);
  const showPhoto = Boolean(photoUrl) && !broken;
  return (
    <span
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-soft font-semibold text-green-dark"
      style={{ width: size, height: size, fontSize: size * 0.33 }}
    >
      {showPhoto ? (
        <img src={photoUrl!} alt={`Photo of ${name}`} loading="lazy" onError={() => setBroken(true)} className="h-full w-full object-cover" />
      ) : (
        initials
      )}
    </span>
  );
}
