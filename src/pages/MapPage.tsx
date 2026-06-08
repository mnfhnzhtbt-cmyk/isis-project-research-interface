import { useEffect, useMemo, useState } from "react";
import { EvidenceStamp } from "../components/EvidenceStamp";
import { Graph } from "../components/Graph";
import { NodeInspector } from "../components/NodeInspector";
import { edges } from "../data/edges";
import { clusters, nodes } from "../data/nodes";

export function MapPage() {
  const [selectedId, setSelectedId] = useState<string | undefined>("isis-procedure");
  const [query, setQuery] = useState("");
  const [activeClusters, setActiveClusters] = useState(() => new Set(clusters.filter((cluster) => cluster !== "Archive / Sources")));

  const visibleNodes = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return nodes.filter((node) => {
      const matchesCluster = activeClusters.has(node.cluster) || node.id === selectedId;
      const matchesQuery =
        normalized.length === 0 ||
        [node.title, node.subtitle, node.summary, node.cluster, node.type, ...node.materials]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      return matchesCluster && matchesQuery;
    });
  }, [activeClusters, query, selectedId]);

  const selected = nodes.find((node) => node.id === selectedId);

  useEffect(() => {
    if (selectedId && !visibleNodes.some((node) => node.id === selectedId)) {
      setSelectedId(visibleNodes[0]?.id);
    }
  }, [selectedId, visibleNodes]);

  function toggleCluster(cluster: string) {
    setActiveClusters((current) => {
      const next = new Set(current);
      if (next.has(cluster)) next.delete(cluster);
      else next.add(cluster);
      return next;
    });
  }

  return (
    <main className="map-page">
      <header className="manifesto">
        <div className="manifesto__index">RESEARCH MAP / LIVE INDEX / {visibleNodes.length} NODES</div>
        <h1>ISIS IS A PROCEDURE.</h1>
        <p>Find fragments. Name loss. Anoint the body. Return breath. Protect the heart. Conceive a future. Come forth by day.</p>
      </header>

      <div className="map-stage">
        <Graph nodes={visibleNodes} edges={edges} selectedId={selectedId} onSelect={setSelectedId} />
        <NodeInspector node={selected} onSelect={setSelectedId} onClose={() => setSelectedId(undefined)} />
      </div>

      <section className="map-controls" aria-label="Map filters">
        <label className="search-field">
          <span>SEARCH THE FIELD</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="resin / heart / Philae / evidence" />
        </label>
        <div className="filter-set">
          {clusters.map((cluster) => (
            <button
              key={cluster}
              className={activeClusters.has(cluster) ? "is-active" : ""}
              onClick={() => toggleCluster(cluster)}
            >
              <i />{cluster}
            </button>
          ))}
        </div>
      </section>

      <section className="map-knowledge-key">
        <div>
          <span>KNOWLEDGE STATUS / COMPACT LEGEND</span>
          <div className="stamp-row">
            {(["TEXTUAL SOURCE", "ARCHAEOLOGICAL SOURCE", "CHEMICAL EVIDENCE", "INTERPRETATION", "PERFUMERY TRANSLATION", "ARTISTIC SPECULATION"] as const)
              .map((status) => <EvidenceStamp key={status} status={status} />)}
          </div>
        </div>
        <aside>
          <span>RESEARCH ETHICS</span>
          <p>Perfume makes no claim to cure trauma. Its project role is an olfactory anchor, ritual object and sensory cue within a consent-based guided practice.</p>
        </aside>
      </section>
    </main>
  );
}
