import { Component, type ErrorInfo, type ReactNode } from "react";

// If any page crashes, show a friendly message instead of a blank white screen.
// The real error is still printed in the browser Console for debugging.
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Page crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div role="alert" className="flex min-h-screen items-center justify-center bg-soft p-6">
        <div className="w-full max-w-md rounded-3xl border border-line bg-white p-8 text-center shadow-[0_30px_80px_-30px_rgba(11,32,55,0.35)]">
          <p className="text-[11px] font-bold tracking-[0.24em] text-green-dark uppercase">PSSA</p>
          <h1 className="mt-3 text-2xl font-semibold text-navy">Something went wrong</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            This page ran into a problem. Reloading usually fixes it. If it keeps happening, please let us know.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-dark"
            >
              Reload page
            </button>
            <a
              href="/"
              className="rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-soft"
            >
              Go to the home page
            </a>
          </div>
        </div>
      </div>
    );
  }
}
