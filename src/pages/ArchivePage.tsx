import { useMemo, useState } from "react";
import { EvidenceStamp } from "../components/EvidenceStamp";
import { nodes } from "../data/nodes";
import { sources } from "../data/sources";

export function ArchivePage() {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const filteredSources = useMemo(
    () => sources.filter((source) => [source.title, source.publisher, source.discipline, source.scope].join(" ").toLowerCase().includes(normalized)),
    [normalized],
  );
  const filteredNodes = useMemo(
    () => nodes.filter((node) => node.type !== "source" && [node.title, node.cluster, node.type, node.summary].join(" ").toLowerCase().includes(normalized)),
    [normalized],
  );

  return (
    <main className="document-page archive-page">
      <header className="page-intro">
        <span>ARCHIVE / SOURCE CONTROL / ACCESS LINKS</span>
        <h1>Every claim needs an address.</h1>
        <p>Institutional records, object pages, scholarly translations and peer-reviewed studies form the evidence layer of the project.</p>
        <label className="search-field search-field--page">
          <span>QUERY ARCHIVE</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search source, discipline, object or material" />
        </label>
      </header>

      <section className="archive-section">
        <div className="section-heading"><h2>Sources</h2><span>{filteredSources.length} records</span></div>
        <div className="source-grid">
          {filteredSources.map((source, index) => (
            <article className="source-card" key={source.id}>
              <div className="source-card__top"><span>S.{String(index + 1).padStart(2, "0")}</span><b>{source.authority}</b></div>
              <h3>{source.title}</h3>
              <p className="source-card__meta">{source.publisher} / {source.year} / {source.discipline}</p>
              <p>{source.scope}</p>
              <div className="source-card__limit"><strong>Reading limit</strong>{source.limits}</div>
              <a href={source.url} target="_blank" rel="noreferrer">OPEN SOURCE ↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="archive-section">
        <div className="section-heading"><h2>Knowledge index</h2><span>{filteredNodes.length} records</span></div>
        <div className="index-table">
          {filteredNodes.map((node, index) => (
            <article key={node.id}>
              <span>{String(index + 1).padStart(3, "0")}</span>
              <div><h3>{node.title}</h3><p>{node.summary}</p></div>
              <small>{node.cluster}<br />{node.type}</small>
              <div className="stamp-row">{node.evidenceStatus.slice(0, 2).map((status) => <EvidenceStamp key={status} status={status} />)}</div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
