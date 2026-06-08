import { sources } from "../data/sources";
import type { KnowledgeNode } from "../data/types";
import { EvidenceStamp } from "./EvidenceStamp";

export function NodeInspector({
  node,
  onSelect,
  onClose,
}: {
  node?: KnowledgeNode;
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  if (!node) {
    return (
      <aside className="inspector inspector--empty">
        <div className="inspector__eyebrow">NODE INSPECTOR / IDLE</div>
        <p>Select a node to inspect its claim, evidence boundary, materials and citations.</p>
        <div className="crosshair" aria-hidden="true" />
      </aside>
    );
  }

  const citedSources = sources.filter((source) => node.sources.includes(source.id));

  return (
    <aside className="inspector">
      <button className="inspector__close" onClick={onClose} aria-label="Close inspector">×</button>
      <div className="inspector__eyebrow">{node.cluster} / {node.type} / {node.id}</div>
      <h2>{node.title}</h2>
      <p className="inspector__subtitle">{node.subtitle}</p>
      <div className="stamp-row">
        {node.evidenceStatus.map((status) => <EvidenceStamp key={status} status={status} />)}
      </div>

      <section>
        <h3>Statement</h3>
        <p>{node.summary}</p>
        <p>{node.body}</p>
      </section>

      <section className="audit-note">
        <h3>Evidence boundary</h3>
        <p>{node.auditNote}</p>
      </section>

      <section>
        <h3>Perfume function</h3>
        <p>{node.perfumeFunction}</p>
      </section>

      {node.materials.length > 0 && (
        <section>
          <h3>Material register</h3>
          <div className="capsules">
            {node.materials.map((material) => <span key={material}>{material}</span>)}
          </div>
        </section>
      )}

      {citedSources.length > 0 && (
        <section>
          <h3>Archival footnotes</h3>
          <ol className="footnotes">
            {citedSources.map((source) => (
              <li key={source.id}>
                <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a>
                <small>{source.publisher} / {source.year}</small>
              </li>
            ))}
          </ol>
        </section>
      )}

      {node.relatedNodeIds.length > 0 && (
        <section>
          <h3>Connected nodes</h3>
          <div className="related-list">
            {node.relatedNodeIds.map((id) => (
              <button key={id} onClick={() => onSelect(id)}>{id.replaceAll("-", " ")}</button>
            ))}
          </div>
        </section>
      )}
    </aside>
  );
}
