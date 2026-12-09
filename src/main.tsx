import { Component, useEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { document.getElementById("intro")?.remove(); }
  render() {
    if (this.state.failed) return <main className="min-h-screen grid place-items-center p-6 bg-background text-foreground"><div className="text-center"><h1 className="text-2xl font-semibold mb-3">Shripal Singh</h1><p className="mb-4 text-muted-foreground">The portfolio could not load. Please try again.</p><button className="rounded-lg bg-primary text-primary-foreground px-5 py-2" onClick={() => location.reload()}>Reload website</button></div></main>;
    return this.props.children;
  }
}
function ReadyApp() {
  useEffect(() => {
    window.dispatchEvent(new Event("portfolio:ready"));
    const url = new URL(window.location.href);
    if (url.searchParams.has("retry")) {
      url.searchParams.delete("retry");
      history.replaceState(history.state, "", url.pathname + url.search + url.hash);
    }
  }, []);
  return <App />;
}
const root = document.getElementById("root");
if (root) createRoot(root).render(<ErrorBoundary><ReadyApp /></ErrorBoundary>);
