import { useEffect, useState, type CSSProperties } from "react";

// The API sends files with a "same site only" framing rule, so a PDF from the
// API can't be shown in an iframe directly (the browser shows "refused to connect").
// Instead we download the PDF with the member's session, then show our own copy.
export default function PdfFrame({
  src,
  title,
  className,
  style,
}: {
  src: string;
  title: string;
  className?: string;
  style?: CSSProperties;
}) {
  const [loaded, setLoaded] = useState<{ src: string; url: string | null; failed: boolean } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let objectUrl: string | null = null;
    fetch(src, { credentials: "include", signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.blob();
      })
      .then((blob) => {
        objectUrl = URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));
        setLoaded({ src, url: objectUrl, failed: false });
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoaded({ src, url: null, failed: true });
      });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  const current = loaded?.src === src ? loaded : null;

  if (!current?.url) {
    return (
      <div className={className} style={{ ...style, display: "grid", placeItems: "center" }}>
        <p style={{ fontSize: 13, color: "#647386", padding: 16, textAlign: "center" }}>
          {current?.failed ? "The brief couldn't be shown here. Use Download PDF instead." : "Loading the brief…"}
        </p>
      </div>
    );
  }

  return <iframe title={title} src={current.url} className={className} style={style} />;
}
