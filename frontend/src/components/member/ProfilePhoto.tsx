import { useRef, useState } from "react";
import { uploadProfilePhoto } from "../../api/member";
import { errorMessage } from "../../lib/api";
import { Icon } from "../Icon";
import { Notice, Panel } from "../ui";

const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_PHOTO_MB = 2;

// The member's profile photo: shown on the public register once they're approved.
export function ProfilePhoto({
  photoUrl,
  initials,
  onChange,
}: {
  photoUrl: string | null | undefined;
  initials: string;
  onChange: (photoUrl: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [broken, setBroken] = useState(false);

  async function onFile(file: File) {
    setSaved(false);
    if (!PHOTO_TYPES.includes(file.type)) {
      setError("Upload a JPG, PNG or WebP photo.");
      return;
    }
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) {
      setError(`That photo is too large. The limit is ${MAX_PHOTO_MB} MB.`);
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const { photoUrl: url } = await uploadProfilePhoto(file);
      // Add a timestamp so the browser shows the new photo instead of a cached old one
      onChange(`${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`);
      setBroken(false);
      setSaved(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  const hasPhoto = Boolean(photoUrl) && !broken;

  return (
    <Panel icon="user" title="Profile photo" subtitle="Required. Customers see it on the public register once you're approved.">
      <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            overflow: "hidden",
            flexShrink: 0,
            display: "grid",
            placeItems: "center",
            background: "var(--green-soft)",
            color: "var(--green-dark)",
            fontWeight: 700,
            fontSize: 28,
            border: hasPhoto ? "none" : "2px dashed var(--line)",
          }}
        >
          {hasPhoto ? (
            <img src={photoUrl!} alt="Your profile photo" onError={() => setBroken(true)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            initials
          )}
        </div>

        <div style={{ display: "grid", gap: 8 }}>
          <p className="muted" style={{ margin: 0, fontSize: 14 }}>
            Use a clear, recent photo of your face, like a passport photo. JPG, PNG or WebP, up to {MAX_PHOTO_MB} MB.
          </p>
          <div>
            <button type="button" className="btn btn-green" disabled={busy} onClick={() => input.current?.click()}>
              {busy ? (
                <>
                  <span className="ui-spinner" aria-hidden="true" /> Uploading…
                </>
              ) : (
                <>
                  <Icon name="upload" size={15} /> {hasPhoto ? "Change photo" : "Upload photo"}
                </>
              )}
            </button>
            <input
              ref={input}
              type="file"
              accept={PHOTO_TYPES.join(",")}
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void onFile(file);
              }}
            />
          </div>
        </div>
      </div>

      {!hasPhoto && !error && (
        <Notice tone="amber" title="Add your photo to finish your profile.">
          Your application can't be submitted without a profile photo.
        </Notice>
      )}
      {saved && <Notice tone="green" title="Your photo is saved." />}
      {error && <Notice tone="red" title="We couldn't use that photo">{error}</Notice>}
    </Panel>
  );
}
