import { useEffect, useState } from "react";
import { Mark } from "./components/Mark";
import { Nav } from "./components/Nav";
import { ArchivePage } from "./pages/ArchivePage";
import { MapPage } from "./pages/MapPage";
import { MethodPage } from "./pages/MethodPage";
import { PerfumeLabPage } from "./pages/PerfumeLabPage";

function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  const navigate = (next: string) => {
    window.history.pushState({}, "", next);
    setPath(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return { path, navigate };
}

export function App() {
  const { path, navigate } = usePath();
  const page =
    path === "/archive" ? <ArchivePage /> :
    path === "/perfume-lab" ? <PerfumeLabPage /> :
    path === "/method" ? <MethodPage /> :
    <MapPage />;

  return (
    <div className="app-shell">
      <div className="topbar">
        <Mark compact />
        <Nav path={path} navigate={navigate} />
        <div className="topbar__status"><i /> EVIDENCE LAYER ACTIVE</div>
      </div>
      {page}
      <footer className="site-footer">
        <Mark />
        <p>Knowledge statuses are part of the interface. All health-related use requires consent, material safety and appropriate professional scope.</p>
        <span>ISIS PROJECT / RESEARCH BUILD 01 / 08.06.2026</span>
      </footer>
    </div>
  );
}
